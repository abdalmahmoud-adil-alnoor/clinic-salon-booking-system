"""REST API and static web server. Developed by Abdalmahmoud Adil Alnoor Suliman."""
import json
import mimetypes
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from .service import BookingError, BookingService

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "web"


def make_handler(service):
    class Handler(BaseHTTPRequestHandler):
        server_version = "BookingSystem/1.0"

        def log_message(self, fmt, *args):
            print(f"{self.address_string()} {fmt % args}")

        def do_GET(self):
            self._handle("GET")

        def do_POST(self):
            self._handle("POST")

        def _handle(self, method):
            parsed = urlparse(self.path)
            path = parsed.path.rstrip("/") or "/"
            query = {k: v[0] for k, v in parse_qs(parsed.query).items()}
            try:
                if path.startswith("/api/"):
                    self._api(method, path, query)
                elif method == "GET":
                    self._static(path)
                else:
                    self._json({"error": "Method not allowed"}, 405)
            except BookingError as exc:
                self._json({"error": str(exc)}, exc.status)
            except (ValueError, TypeError) as exc:
                self._json({"error": str(exc)}, 400)
            except Exception as exc:  # keep API errors JSON, never leak a stack trace
                print("Server error:", repr(exc))
                self._json({"error": "Internal server error"}, 500)

        def _api(self, method, path, query):
            body = self._body() if method == "POST" else {}
            if method == "GET" and path == "/api/health":
                return self._json({"status": "ok", "developer": "Abdalmahmoud Adil Alnoor Suliman"})
            if method == "GET" and path == "/api/catalog":
                return self._json(service.catalog())
            if method == "GET" and path == "/api/availability":
                slots = service.availability(
                    int(query["provider_id"]), int(query["service_id"]), query["date"]
                )
                return self._json({"slots": slots})
            if method == "POST" and path == "/api/auth/register":
                user = service.register(
                    body.get("name"), body.get("email"), body.get("password", ""),
                    body.get("phone", ""), body.get("role", "customer"),
                )
                return self._json({"user": user}, 201)
            if method == "POST" and path == "/api/auth/login":
                return self._json(service.login(body.get("email"), body.get("password", "")))

            user = service.authenticate(self._token())
            if method == "GET" and path == "/api/auth/me":
                return self._json({"user": user})
            if method == "POST" and path == "/api/auth/logout":
                service.logout(self._token())
                return self._json({"ok": True})
            if method == "GET" and path == "/api/bookings":
                return self._json({"bookings": service.list_bookings(user)})
            if method == "POST" and path == "/api/bookings":
                booking = service.create_booking(
                    user, int(body["provider_id"]), int(body["service_id"]),
                    body.get("starts_at"), body.get("notes", ""),
                )
                return self._json({"booking": booking}, 201)
            if method == "POST" and path.startswith("/api/bookings/") and path.endswith("/cancel"):
                booking_id = int(path.split("/")[3])
                return self._json({"booking": service.cancel_booking(user, booking_id)})
            if method == "GET" and path == "/api/admin/stats":
                return self._json({"stats": service.admin_stats(user)})
            if method == "POST" and path == "/api/admin/services":
                return self._json({"service": service.create_service(user, body)}, 201)
            return self._json({"error": "API route not found"}, 404)

        def _token(self):
            header = self.headers.get("Authorization", "")
            return header[7:].strip() if header.lower().startswith("bearer ") else ""

        def _body(self):
            length = int(self.headers.get("Content-Length") or 0)
            if length > 1_000_000:
                raise BookingError("Request body is too large", 413)
            raw = self.rfile.read(length) if length else b"{}"
            try:
                data = json.loads(raw.decode("utf-8"))
            except (UnicodeDecodeError, json.JSONDecodeError) as exc:
                raise BookingError("Request body must be valid JSON") from exc
            if not isinstance(data, dict):
                raise BookingError("Request body must be a JSON object")
            return data

        def _static(self, path):
            relative = "index.html" if path == "/" else path.lstrip("/")
            target = (WEB / relative).resolve()
            if WEB.resolve() not in target.parents and target != WEB.resolve():
                return self._json({"error": "Not found"}, 404)
            if not target.is_file():
                target = WEB / "index.html"
            content = target.read_bytes()
            content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
            self.send_response(200)
            self.send_header("Content-Type", content_type + "; charset=utf-8")
            self.send_header("Content-Length", str(len(content)))
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Referrer-Policy", "no-referrer")
            self.end_headers()
            self.wfile.write(content)

        def _json(self, payload, status=200):
            content = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(content)))
            self.send_header("X-Content-Type-Options", "nosniff")
            self.end_headers()
            self.wfile.write(content)

    return Handler


def serve(db_path, host="127.0.0.1", port=8000):
    service = BookingService(db_path)
    server = ThreadingHTTPServer((host, port), make_handler(service))
    print(f"Booking system: http://{host}:{port}")
    print("Developed by Abdalmahmoud Adil Alnoor Suliman")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped")
    finally:
        server.server_close()
