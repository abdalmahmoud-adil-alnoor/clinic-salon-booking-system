"""Business logic for bookings. Developed by Abdalmahmoud Adil Alnoor Suliman."""
import re
from datetime import datetime, time, timedelta, timezone

from .auth import hash_password, new_token, verify_password
from .db import connect

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


class BookingError(Exception):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


def public_user(row):
    return {key: row[key] for key in ("id", "name", "email", "role", "phone")}


class BookingService:
    def __init__(self, db_path):
        self.db_path = str(db_path)

    def _conn(self):
        return connect(self.db_path)

    def register(self, name, email, password, phone="", role="customer"):
        name = (name or "").strip()
        email = (email or "").strip().lower()
        if len(name) < 2:
            raise BookingError("Name is required")
        if not EMAIL_RE.match(email):
            raise BookingError("Valid email is required")
        if role not in ("customer", "provider"):
            raise BookingError("Public registration is for customers and providers")
        conn = self._conn()
        try:
            cur = conn.execute(
                "INSERT INTO users(name,email,password_hash,role,phone,created_at) VALUES(?,?,?,?,?,?)",
                (name, email, hash_password(password), role, phone or "",
                 datetime.now(timezone.utc).isoformat()),
            )
            conn.commit()
            row = conn.execute("SELECT * FROM users WHERE id=?", (cur.lastrowid,)).fetchone()
            return public_user(row)
        except Exception as exc:
            if "UNIQUE" in str(exc):
                raise BookingError("Email is already registered", 409) from exc
            raise
        finally:
            conn.close()

    def login(self, email, password):
        conn = self._conn()
        try:
            row = conn.execute(
                "SELECT * FROM users WHERE email=? COLLATE NOCASE", ((email or "").strip(),)
            ).fetchone()
            if not row or not verify_password(password or "", row["password_hash"]):
                raise BookingError("Invalid email or password", 401)
            token = new_token()
            expires = datetime.now(timezone.utc) + timedelta(days=7)
            conn.execute(
                "INSERT INTO sessions(token,user_id,expires_at) VALUES(?,?,?)",
                (token, row["id"], expires.isoformat()),
            )
            conn.commit()
            return {"token": token, "expires_at": expires.isoformat(), "user": public_user(row)}
        finally:
            conn.close()

    def authenticate(self, token):
        if not token:
            raise BookingError("Login required", 401)
        conn = self._conn()
        try:
            row = conn.execute(
                """SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id
                   WHERE s.token=? AND s.expires_at>?""",
                (token, datetime.now(timezone.utc).isoformat()),
            ).fetchone()
            if not row:
                raise BookingError("Session expired, please login again", 401)
            return public_user(row)
        finally:
            conn.close()

    def logout(self, token):
        conn = self._conn()
        try:
            conn.execute("DELETE FROM sessions WHERE token=?", (token,))
            conn.commit()
        finally:
            conn.close()

    def catalog(self):
        conn = self._conn()
        try:
            businesses = [dict(r) for r in conn.execute("SELECT * FROM businesses ORDER BY id")]
            providers = [dict(r) for r in conn.execute(
                """SELECT p.id,p.business_id,p.name,p.title,p.specialty,b.name AS business_name,
                          b.business_type,b.city
                   FROM providers p JOIN businesses b ON b.id=p.business_id ORDER BY p.id"""
            )]
            services = [dict(r) for r in conn.execute(
                """SELECT s.*,b.name AS business_name,b.business_type,b.city
                   FROM services s JOIN businesses b ON b.id=s.business_id
                   WHERE s.active=1 ORDER BY s.id"""
            )]
            links = [dict(r) for r in conn.execute("SELECT * FROM provider_services")]
            return {"businesses": businesses, "providers": providers,
                    "services": services, "provider_services": links}
        finally:
            conn.close()

    def availability(self, provider_id, service_id, date_text, now=None):
        try:
            day = datetime.strptime(date_text, "%Y-%m-%d").date()
        except (TypeError, ValueError) as exc:
            raise BookingError("Date must use YYYY-MM-DD") from exc
        conn = self._conn()
        try:
            service = self._service_for_provider(conn, provider_id, service_id)
            hours = conn.execute(
                "SELECT * FROM working_hours WHERE provider_id=? AND weekday=?",
                (provider_id, day.weekday()),
            ).fetchone()
            if not hours:
                return []
            start_clock = time.fromisoformat(hours["start_time"])
            end_clock = time.fromisoformat(hours["end_time"])
            cursor = datetime.combine(day, start_clock)
            closing = datetime.combine(day, end_clock)
            duration = timedelta(minutes=service["duration_minutes"])
            step = timedelta(minutes=15)
            booked = conn.execute(
                """SELECT starts_at,ends_at FROM appointments
                   WHERE provider_id=? AND status='confirmed'
                     AND starts_at < ? AND ends_at > ?""",
                (provider_id, closing.isoformat(timespec="minutes"),
                 cursor.isoformat(timespec="minutes")),
            ).fetchall()
            intervals = [
                (datetime.fromisoformat(r["starts_at"]),
                 datetime.fromisoformat(r["ends_at"]) + timedelta(minutes=service["buffer_minutes"]))
                for r in booked
            ]
            current = now or datetime.now()
            slots = []
            while cursor + duration <= closing:
                slot_end = cursor + duration
                overlaps = any(cursor < end and slot_end > start for start, end in intervals)
                if cursor > current and not overlaps:
                    slots.append({
                        "starts_at": cursor.isoformat(timespec="minutes"),
                        "ends_at": slot_end.isoformat(timespec="minutes"),
                        "label": cursor.strftime("%H:%M"),
                    })
                cursor += step
            return slots
        finally:
            conn.close()

    def create_booking(self, user, provider_id, service_id, starts_at, notes=""):
        if user["role"] not in ("customer", "admin"):
            raise BookingError("Only customers can create bookings", 403)
        try:
            start = datetime.fromisoformat(starts_at)
        except (TypeError, ValueError) as exc:
            raise BookingError("starts_at must be an ISO date and time") from exc
        if start <= datetime.now():
            raise BookingError("Appointment must be in the future")
        conn = self._conn()
        try:
            conn.execute("BEGIN IMMEDIATE")
            service = self._service_for_provider(conn, provider_id, service_id)
            end = start + timedelta(minutes=service["duration_minutes"])
            self._assert_within_hours(conn, provider_id, start, end)
            conflict = conn.execute(
                """SELECT id FROM appointments
                   WHERE provider_id=? AND status='confirmed'
                     AND starts_at < ? AND ends_at > ? LIMIT 1""",
                (provider_id, end.isoformat(timespec="minutes"),
                 start.isoformat(timespec="minutes")),
            ).fetchone()
            if conflict:
                raise BookingError("This time is already booked", 409)
            cur = conn.execute(
                """INSERT INTO appointments(customer_id,provider_id,service_id,starts_at,ends_at,status,notes,created_at)
                   VALUES(?,?,?,?,?,'confirmed',?,?)""",
                (user["id"], provider_id, service_id,
                 start.isoformat(timespec="minutes"), end.isoformat(timespec="minutes"),
                 (notes or "")[:500], datetime.now(timezone.utc).isoformat()),
            )
            conn.commit()
            return self._booking(conn, cur.lastrowid)
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    def list_bookings(self, user):
        conn = self._conn()
        try:
            base = """SELECT a.*,s.name AS service_name,s.name_ar AS service_name_ar,s.price_sar,
                             p.name AS provider_name,p.title AS provider_title,
                             b.name AS business_name,b.business_type,b.city,
                             u.name AS customer_name,u.email AS customer_email
                      FROM appointments a
                      JOIN services s ON s.id=a.service_id
                      JOIN providers p ON p.id=a.provider_id
                      JOIN businesses b ON b.id=p.business_id
                      JOIN users u ON u.id=a.customer_id"""
            if user["role"] == "admin":
                rows = conn.execute(base + " ORDER BY a.starts_at DESC")
            elif user["role"] == "provider":
                rows = conn.execute(
                    base + " WHERE p.user_id=? ORDER BY a.starts_at DESC", (user["id"],)
                )
            else:
                rows = conn.execute(
                    base + " WHERE a.customer_id=? ORDER BY a.starts_at DESC", (user["id"],)
                )
            return [dict(r) for r in rows]
        finally:
            conn.close()

    def cancel_booking(self, user, booking_id):
        conn = self._conn()
        try:
            row = conn.execute(
                """SELECT a.*,p.user_id AS provider_user_id FROM appointments a
                   JOIN providers p ON p.id=a.provider_id WHERE a.id=?""",
                (booking_id,),
            ).fetchone()
            if not row:
                raise BookingError("Booking not found", 404)
            allowed = (
                user["role"] == "admin"
                or row["customer_id"] == user["id"]
                or row["provider_user_id"] == user["id"]
            )
            if not allowed:
                raise BookingError("You cannot cancel this booking", 403)
            if row["status"] != "confirmed":
                raise BookingError("Only confirmed bookings can be cancelled", 409)
            conn.execute("UPDATE appointments SET status='cancelled' WHERE id=?", (booking_id,))
            conn.commit()
            return self._booking(conn, booking_id)
        finally:
            conn.close()

    def admin_stats(self, user):
        if user["role"] != "admin":
            raise BookingError("Admin access required", 403)
        conn = self._conn()
        try:
            stats = {}
            for key, query in {
                "users": "SELECT COUNT(*) FROM users",
                "businesses": "SELECT COUNT(*) FROM businesses",
                "providers": "SELECT COUNT(*) FROM providers",
                "services": "SELECT COUNT(*) FROM services WHERE active=1",
                "appointments": "SELECT COUNT(*) FROM appointments",
                "confirmed": "SELECT COUNT(*) FROM appointments WHERE status='confirmed'",
                "cancelled": "SELECT COUNT(*) FROM appointments WHERE status='cancelled'",
            }.items():
                stats[key] = conn.execute(query).fetchone()[0]
            stats["confirmed_revenue_sar"] = conn.execute(
                """SELECT COALESCE(SUM(s.price_sar),0) FROM appointments a
                   JOIN services s ON s.id=a.service_id WHERE a.status='confirmed'"""
            ).fetchone()[0]
            stats["by_business_type"] = [dict(r) for r in conn.execute(
                """SELECT b.business_type,COUNT(*) AS bookings
                   FROM appointments a JOIN providers p ON p.id=a.provider_id
                   JOIN businesses b ON b.id=p.business_id GROUP BY b.business_type"""
            )]
            return stats
        finally:
            conn.close()

    def create_service(self, user, data):
        if user["role"] != "admin":
            raise BookingError("Admin access required", 403)
        required = ("business_id", "name", "duration_minutes", "price_sar")
        if any(data.get(key) in (None, "") for key in required):
            raise BookingError("business_id, name, duration_minutes and price_sar are required")
        conn = self._conn()
        try:
            cur = conn.execute(
                """INSERT INTO services(business_id,name,name_ar,duration_minutes,buffer_minutes,price_sar)
                   VALUES(?,?,?,?,?,?)""",
                (int(data["business_id"]), str(data["name"]).strip(),
                 str(data.get("name_ar", "")).strip(), int(data["duration_minutes"]),
                 int(data.get("buffer_minutes", 0)), float(data["price_sar"])),
            )
            conn.commit()
            return dict(conn.execute("SELECT * FROM services WHERE id=?", (cur.lastrowid,)).fetchone())
        finally:
            conn.close()

    def _service_for_provider(self, conn, provider_id, service_id):
        row = conn.execute(
            """SELECT s.* FROM services s
               JOIN provider_services ps ON ps.service_id=s.id
               WHERE ps.provider_id=? AND s.id=? AND s.active=1""",
            (provider_id, service_id),
        ).fetchone()
        if not row:
            raise BookingError("Service is not offered by this provider", 404)
        return row

    def _assert_within_hours(self, conn, provider_id, start, end):
        hours = conn.execute(
            "SELECT * FROM working_hours WHERE provider_id=? AND weekday=?",
            (provider_id, start.weekday()),
        ).fetchone()
        if not hours:
            raise BookingError("Provider is closed on this day")
        opening = datetime.combine(start.date(), time.fromisoformat(hours["start_time"]))
        closing = datetime.combine(start.date(), time.fromisoformat(hours["end_time"]))
        if start < opening or end > closing:
            raise BookingError("Appointment is outside working hours")

    def _booking(self, conn, booking_id):
        row = conn.execute(
            """SELECT a.*,s.name AS service_name,s.price_sar,p.name AS provider_name,
                      b.name AS business_name,b.business_type,b.city
               FROM appointments a JOIN services s ON s.id=a.service_id
               JOIN providers p ON p.id=a.provider_id
               JOIN businesses b ON b.id=p.business_id WHERE a.id=?""",
            (booking_id,),
        ).fetchone()
        return dict(row)
