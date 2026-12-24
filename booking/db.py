"""SQLite schema and demo seed data.

Developed by Abdalmahmoud Adil Alnoor Suliman.
Demo businesses and people are sample data for local evaluation. Replace them
with real business data before production use.
"""
import sqlite3
from datetime import datetime, timedelta, timezone
from pathlib import Path

from .auth import hash_password

SCHEMA = """
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('customer','provider','admin')),
    phone TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS businesses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    business_type TEXT NOT NULL CHECK(business_type IN ('clinic','salon')),
    city TEXT NOT NULL,
    address TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS providers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    specialty TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    name_ar TEXT NOT NULL DEFAULT '',
    duration_minutes INTEGER NOT NULL CHECK(duration_minutes BETWEEN 5 AND 480),
    buffer_minutes INTEGER NOT NULL DEFAULT 0 CHECK(buffer_minutes BETWEEN 0 AND 120),
    price_sar REAL NOT NULL CHECK(price_sar >= 0),
    active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS provider_services (
    provider_id INTEGER NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
    service_id INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    PRIMARY KEY(provider_id, service_id)
);
CREATE TABLE IF NOT EXISTS working_hours (
    provider_id INTEGER NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
    weekday INTEGER NOT NULL CHECK(weekday BETWEEN 0 AND 6),
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    PRIMARY KEY(provider_id, weekday)
);
CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL REFERENCES users(id),
    provider_id INTEGER NOT NULL REFERENCES providers(id),
    service_id INTEGER NOT NULL REFERENCES services(id),
    starts_at TEXT NOT NULL,
    ends_at TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'confirmed'
        CHECK(status IN ('confirmed','cancelled','completed','no_show')),
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    CHECK(ends_at > starts_at)
);
CREATE INDEX IF NOT EXISTS idx_appointments_provider_time
    ON appointments(provider_id, starts_at, ends_at, status);
CREATE INDEX IF NOT EXISTS idx_appointments_customer
    ON appointments(customer_id, starts_at);
"""


def connect(path):
    conn = sqlite3.connect(str(path), timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    conn.execute("PRAGMA journal_mode = WAL")
    return conn


def init_db(path, seed=True):
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    conn = connect(path)
    try:
        conn.executescript(SCHEMA)
        if seed and conn.execute("SELECT COUNT(*) FROM businesses").fetchone()[0] == 0:
            seed_demo(conn)
        conn.commit()
    finally:
        conn.close()
    return path


def seed_demo(conn):
    now = datetime.now(timezone.utc).isoformat()
    users = [
        ("System Admin", "admin@demo.local", "Admin123!", "admin", "+966500000001"),
        ("Dr. Sara Ahmed", "provider@demo.local", "Provider123!", "provider", "+966500000002"),
        ("Demo Customer", "customer@demo.local", "Customer123!", "customer", "+966500000003"),
    ]
    user_ids = {}
    for name, email, password, role, phone in users:
        cur = conn.execute(
            "INSERT INTO users(name,email,password_hash,role,phone,created_at) VALUES(?,?,?,?,?,?)",
            (name, email, hash_password(password), role, phone, now),
        )
        user_ids[email] = cur.lastrowid

    businesses = [
        ("Riyadh Care Clinic", "clinic", "Riyadh", "King Fahd Road", "+966112345678"),
        ("Glow Studio Salon", "salon", "Riyadh", "Al Olaya", "+966112345679"),
        ("Jeddah Dental Clinic", "clinic", "Jeddah", "Tahlia Street", "+966122345678"),
    ]
    business_ids = []
    for row in businesses:
        business_ids.append(conn.execute(
            "INSERT INTO businesses(name,business_type,city,address,phone) VALUES(?,?,?,?,?)", row
        ).lastrowid)

    providers = [
        (business_ids[0], user_ids["provider@demo.local"], "Dr. Sara Ahmed", "General Practitioner", "Family medicine"),
        (business_ids[0], None, "Dr. Omar Khalid", "Dermatologist", "Skin care"),
        (business_ids[1], None, "Lina Haddad", "Senior Stylist", "Hair and beauty"),
        (business_ids[2], None, "Dr. Maya Nasser", "Dentist", "Cosmetic dentistry"),
    ]
    provider_ids = []
    for row in providers:
        provider_ids.append(conn.execute(
            "INSERT INTO providers(business_id,user_id,name,title,specialty) VALUES(?,?,?,?,?)", row
        ).lastrowid)

    services = [
        (business_ids[0], "General Consultation", "استشارة عامة", 30, 5, 200),
        (business_ids[0], "Dermatology Consultation", "استشارة جلدية", 45, 10, 350),
        (business_ids[1], "Haircut and Styling", "قص وتصفيف شعر", 60, 10, 180),
        (business_ids[1], "Facial Treatment", "جلسة تنظيف بشرة", 75, 10, 300),
        (business_ids[2], "Dental Checkup", "فحص أسنان", 40, 10, 250),
        (business_ids[2], "Teeth Cleaning", "تنظيف أسنان", 50, 10, 320),
    ]
    service_ids = []
    for row in services:
        service_ids.append(conn.execute(
            """INSERT INTO services(business_id,name,name_ar,duration_minutes,buffer_minutes,price_sar)
               VALUES(?,?,?,?,?,?)""", row
        ).lastrowid)

    links = [(0, 0), (1, 1), (2, 2), (2, 3), (3, 4), (3, 5)]
    for provider_index, service_index in links:
        conn.execute(
            "INSERT INTO provider_services(provider_id,service_id) VALUES(?,?)",
            (provider_ids[provider_index], service_ids[service_index]),
        )

    # Monday to Saturday. Python weekday: Monday=0 ... Sunday=6.
    for provider_id in provider_ids:
        for weekday in range(6):
            conn.execute(
                "INSERT INTO working_hours(provider_id,weekday,start_time,end_time) VALUES(?,?,?,?)",
                (provider_id, weekday, "09:00", "17:00"),
            )

    # A few upcoming sample appointments so dashboards are not empty.
    base = datetime.now().replace(hour=10, minute=0, second=0, microsecond=0) + timedelta(days=1)
    while base.weekday() == 6:
        base += timedelta(days=1)
    samples = [(0, 0, 0), (2, 2, 2), (3, 4, 4)]
    for provider_index, service_index, hour_offset in samples:
        start = base + timedelta(hours=hour_offset)
        duration = services[service_index][3]
        end = start + timedelta(minutes=duration)
        conn.execute(
            """INSERT INTO appointments(customer_id,provider_id,service_id,starts_at,ends_at,status,notes,created_at)
               VALUES(?,?,?,?,?,'confirmed','Sample appointment',?)""",
            (
                user_ids["customer@demo.local"],
                provider_ids[provider_index],
                service_ids[service_index],
                start.isoformat(timespec="minutes"),
                end.isoformat(timespec="minutes"),
                now,
            ),
        )
