import json
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from datetime import datetime, timedelta
from http.server import ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from booking.auth import hash_password, verify_password
from booking.db import init_db
from booking.server import make_handler
from booking.service import BookingError, BookingService


class BookingTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.db = Path(self.tmp.name) / "test.db"
        init_db(self.db, seed=True)
        self.service = BookingService(self.db)
        self.customer = self.service.login("customer@demo.local", "Customer123!")["user"]
        self.admin = self.service.login("admin@demo.local", "Admin123!")["user"]
        self.provider = self.service.login("provider@demo.local", "Provider123!")["user"]
        day = datetime.now() + timedelta(days=2)
        while day.weekday() == 6:
            day += timedelta(days=1)
        self.day = day.date()
        self.start = datetime.combine(self.day, datetime.min.time()).replace(hour=11)

    def tearDown(self):
        self.tmp.cleanup()

    def test_password_hashing(self):
        stored = hash_password("StrongPass123")
        self.assertTrue(verify_password("StrongPass123", stored))
        self.assertFalse(verify_password("wrong", stored))

    def test_register_and_duplicate_email(self):
        user = self.service.register("New User", "new@example.com", "Password123")
        self.assertEqual(user["role"], "customer")
        with self.assertRaises(BookingError):
            self.service.register("Other", "NEW@example.com", "Password123")

    def test_login_rejects_wrong_password(self):
        with self.assertRaises(BookingError):
            self.service.login("customer@demo.local", "wrong-password")

    def test_catalog_has_clinics_and_salons(self):
        catalog = self.service.catalog()
        types = {b["business_type"] for b in catalog["businesses"]}
        self.assertEqual(types, {"clinic", "salon"})
        self.assertGreaterEqual(len(catalog["services"]), 6)

    def test_availability_slots(self):
        slots = self.service.availability(1, 1, self.day.isoformat())
        self.assertTrue(slots)
        self.assertEqual(slots[0]["label"], "09:00")

    def test_create_booking_and_prevent_double_booking(self):
        booking = self.service.create_booking(
            self.customer, 1, 1, self.start.isoformat(timespec="minutes")
        )
        self.assertEqual(booking["status"], "confirmed")
        with self.assertRaises(BookingError) as ctx:
            self.service.create_booking(
                self.customer, 1, 1, self.start.isoformat(timespec="minutes")
            )
        self.assertEqual(ctx.exception.status, 409)

    def test_booking_outside_hours_rejected(self):
        late = self.start.replace(hour=18)
        with self.assertRaises(BookingError):
            self.service.create_booking(self.customer, 1, 1, late.isoformat(timespec="minutes"))

    def test_wrong_provider_service_rejected(self):
        with self.assertRaises(BookingError):
            self.service.create_booking(
                self.customer, 3, 1, self.start.isoformat(timespec="minutes")
            )

    def test_customer_sees_only_own_bookings(self):
        self.service.create_booking(self.customer, 1, 1, self.start.isoformat(timespec="minutes"))
        other = self.service.register("Other", "other@example.com", "Password123")
        self.assertEqual(self.service.list_bookings(other), [])
        self.assertTrue(self.service.list_bookings(self.customer))

    def test_provider_sees_own_schedule(self):
        self.service.create_booking(self.customer, 1, 1, self.start.isoformat(timespec="minutes"))
        bookings = self.service.list_bookings(self.provider)
        self.assertTrue(any(b["starts_at"] == self.start.isoformat(timespec="minutes") for b in bookings))

    def test_cancel_booking_frees_slot(self):
        booking = self.service.create_booking(
            self.customer, 1, 1, self.start.isoformat(timespec="minutes")
        )
        cancelled = self.service.cancel_booking(self.customer, booking["id"])
        self.assertEqual(cancelled["status"], "cancelled")
        slots = self.service.availability(1, 1, self.day.isoformat())
        self.assertIn(self.start.isoformat(timespec="minutes"), [s["starts_at"] for s in slots])

    def test_admin_stats_and_customer_forbidden(self):
        stats = self.service.admin_stats(self.admin)
        self.assertGreaterEqual(stats["appointments"], 3)
        with self.assertRaises(BookingError):
            self.service.admin_stats(self.customer)

    def test_admin_creates_service(self):
        created = self.service.create_service(self.admin, {
            "business_id": 1, "name": "Nutrition Consultation", "name_ar": "استشارة تغذية",
            "duration_minutes": 30, "buffer_minutes": 5, "price_sar": 220,
        })
        self.assertEqual(created["name"], "Nutrition Consultation")

    def test_http_api_health_catalog_login_booking(self):
        server = ThreadingHTTPServer(("127.0.0.1", 0), make_handler(self.service))
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        base = f"http://127.0.0.1:{server.server_address[1]}"
        try:
            with urllib.request.urlopen(base + "/api/health", timeout=5) as response:
                self.assertEqual(json.load(response)["status"], "ok")
            request = urllib.request.Request(
                base + "/api/auth/login",
                data=json.dumps({"email": "customer@demo.local", "password": "Customer123!"}).encode(),
                headers={"Content-Type": "application/json"}, method="POST",
            )
            with urllib.request.urlopen(request, timeout=5) as response:
                token = json.load(response)["token"]
            request = urllib.request.Request(
                base + "/api/bookings",
                data=json.dumps({
                    "provider_id": 3, "service_id": 3,
                    "starts_at": self.start.isoformat(timespec="minutes"),
                }).encode(),
                headers={"Content-Type": "application/json", "Authorization": f"Bearer {token}"},
                method="POST",
            )
            with urllib.request.urlopen(request, timeout=5) as response:
                self.assertEqual(response.status, 201)
                self.assertEqual(json.load(response)["booking"]["business_type"], "salon")
            with urllib.request.urlopen(base + "/", timeout=5) as response:
                html = response.read().decode()
                self.assertIn("Abdalmahmoud Adil Alnoor Suliman", html)
        finally:
            server.shutdown()
            server.server_close()


if __name__ == "__main__":
    unittest.main()
