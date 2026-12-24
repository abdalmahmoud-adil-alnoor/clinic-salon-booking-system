# Clinic and Salon Booking System

Live demo: https://abdalmahmoud-adil-alnoor.github.io/clinic-salon-booking-system/

![Preview](premium-preview.png)
![Preview](premium-features.png)

A complete, real world booking software application for clinics and salons, with customer, provider and admin accounts, live availability, appointment conflict prevention, a REST API, a SQLite database and an Arabic and English web interface.

**Developer:** Abdalmahmoud Adil Alnoor Suliman  
**المطور:** عبدالمحمود عادل النور سليمان

![Dashboard preview](dashboard-preview.png)

## What it does

- Register and login with salted PBKDF2 password hashing and expiring session tokens
- Three roles: customer, provider and admin
- Clinics and salons, providers, services, prices, durations and buffers
- Working hours by weekday and live available time slots every 15 minutes
- Create bookings with database transaction protection against double booking
- Customers see and cancel only their own bookings
- Providers see appointments assigned to their provider profile
- Admin dashboard statistics and admin service creation through the API
- Arabic RTL and English interface with a language toggle
- REST API with JSON errors and authorization checks
- SQLite database with foreign keys, indexes and constraints
- No runtime dependencies: Python standard library only

The seeded businesses, people and appointments are sample demo data so the system can be tried immediately. Replace them with real business data before production use. The booking engine, authentication, database and API are real working software.

## Static live demo

The `live-demo/` folder is a browser-only version for static hosting. Open `live-demo/index.html` or publish that folder as the site root. It supports demo login, registration, availability, booking, cancellation and reset, with data saved in the visitor browser localStorage. It does not share data between devices and is not a replacement for the secure backend below.

## Run locally

Requirements: Python 3.10 or newer.

```bash
cd clinic-salon-booking-system
python3 app.py serve --port 8000
```

Open:

```text
http://127.0.0.1:8000
```

The database is created automatically at `data/booking.db` with demo data.

Create an empty database instead:

```bash
python3 app.py init --db data/empty.db --no-seed
```

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@demo.local` | `Admin123!` |
| Provider | `provider@demo.local` | `Provider123!` |
| Customer | `customer@demo.local` | `Customer123!` |

Change or remove demo accounts before any real deployment.

## How a user tries it

1. Run `python3 app.py serve --port 8000`.
2. Open `http://127.0.0.1:8000`.
3. Login as the demo customer, or register a new customer account.
4. Choose a clinic or salon service, provider and future date.
5. Press **Show available times**, choose a slot and confirm.
6. The booking appears under **My bookings** and can be cancelled.
7. Login as admin to see dashboard statistics.

## API

Base URL: `http://127.0.0.1:8000`

| Method | Route | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Health check |
| GET | `/api/catalog` | Public | Businesses, providers and services |
| GET | `/api/availability?provider_id=1&service_id=1&date=2026-12-22` | Public | Available slots |
| POST | `/api/auth/register` | Public | Create customer or provider account |
| POST | `/api/auth/login` | Public | Login and receive bearer token |
| GET | `/api/auth/me` | Logged in | Current user |
| POST | `/api/auth/logout` | Logged in | End session |
| GET | `/api/bookings` | Logged in | Role scoped booking list |
| POST | `/api/bookings` | Customer or admin | Create booking |
| POST | `/api/bookings/{id}/cancel` | Owner, provider or admin | Cancel booking |
| GET | `/api/admin/stats` | Admin | Dashboard statistics |
| POST | `/api/admin/services` | Admin | Create a service |

Example login:

```bash
curl -X POST http://127.0.0.1:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"customer@demo.local","password":"Customer123!"}'
```

Example booking, replacing the token and using a future working day:

```bash
curl -X POST http://127.0.0.1:8000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"provider_id":1,"service_id":1,"starts_at":"2026-12-22T11:00","notes":"First visit"}'
```

## Project structure

```text
clinic-salon-booking-system/
├── app.py
├── booking/
│   ├── auth.py          Password hashing and tokens
│   ├── db.py            SQLite schema and demo seed
│   ├── service.py       Booking and authorization logic
│   └── server.py        REST API and static file server
├── web/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── live-demo/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── README.md
├── tests/
│   └── test_booking.py
├── assets/
│   ├── dashboard-preview.png
│   └── services-chart.png
└── scripts_make_assets.py
```

## Tests

```bash
python3 -m unittest discover -s tests -v
```

The test suite covers password hashing, registration, duplicate emails, login failure, catalogue data, availability, successful booking, double booking prevention, working hours, provider service validation, role scoped visibility, cancellation freeing a slot, admin statistics, admin service creation and the live HTTP API.

Regenerate preview images:

```bash
python3 scripts_make_assets.py
```

## Production notes

Before real deployment: remove demo accounts, serve behind HTTPS, add rate limiting and email verification, back up the database, set a production database path, and review privacy and medical data requirements for the country of operation. This project does not store medical records or payment card data.

## License

MIT License. Copyright (c) 2026 Abdalmahmoud Adil Alnoor Suliman.

## Portfolio

Project page: [Clinic and Salon Booking System by Abdalmahmoud Adil Alnoor Suliman](https://abdalmahmoud-adil.pages.dev/en/projects/clinic-salon-booking-system/) · [Arabic project page](https://abdalmahmoud-adil.pages.dev/ar/projects/clinic-salon-booking-system/) · [Portfolio](https://abdalmahmoud-adil.pages.dev/en/)
