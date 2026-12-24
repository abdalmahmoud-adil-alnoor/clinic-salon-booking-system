# BookCare Premium Live Demo

A premium static browser demo of the Clinic and Salon Booking System, built as a unique customer experience rather than a basic form. It runs without a backend and saves demo users, bookings, favorites, reviews, waitlist entries, notifications and loyalty points in the browser with localStorage.

**Developer:** Abdalmahmoud Adil Alnoor Suliman
**المطور:** عبدالمحمود عادل النور سليمان

## Experience highlights

- Animated premium interface with glass navigation, floating cards, scroll reveal, hover motion, toasts and a success animation
- Full Arabic RTL and English layouts with a one tap language switch
- Smart recommendations ranked by rating, favorites, visit history and earliest availability, each with a reason label
- Live search plus filters for category, city, price, rating and favorites, with five sort modes
- Twelve services and eight specialists across six clinics and salons in Riyadh, Jeddah and Khobar
- Three step booking flow: specialist, interactive month calendar with availability dots, grouped time slots, then review and confirm
- Favorites for services and specialists, star reviews after completed visits, and a live reviews wall
- Notifications center with unread badge, booking confirmations, reminders, loyalty and waitlist alerts
- Waitlist for full slots and full days, with an alert when a cancellation opens a matching slot
- Loyalty program with Bronze, Silver, Gold and Platinum tiers, progress bar, earn history and points redemption at checkout
- Reschedule and cancel from My bookings, with upcoming, past, cancelled and waitlist tabs
- Provider and admin dashboard with booking statistics and a bookings by service chart
- One tap demo login for customer, provider and admin, plus registration with a welcome points bonus

## Try it

Open `index.html` in a browser, or publish this folder with any static host. The deployment archive keeps `index.html` at its root.

Demo accounts:

| Role | Email | Password |
|---|---|---|
| Customer | `customer@demo.local` | `Customer123!` |
| Provider | `provider@demo.local` | `Provider123!` |
| Admin | `admin@demo.local` | `Admin123!` |

The demo customer starts with favorites, two upcoming bookings, two completed visits ready to review, and 340 loyalty points at Silver tier. Use **Reset demo** at the bottom of the page to restore the starting sample data.

## Tests

```bash
node tests/live_demo.test.js
```

Nine tests cover developer credit, translation parity between Arabic and English, the seeded catalog, calendar availability and Sunday closure, recommendations, filters and loyalty tiers. The full backend project tests run with `python3 -m unittest discover -s tests`.

## Important demo note

This static version is for trying the interface and booking flow. Demo passwords and data stay in the visitor browser localStorage, so it is not secure authentication and it does not share bookings between people or devices. The complete project in the parent folder provides the Python backend, SQLite database, hashed passwords, sessions and REST API for real use.

## Files

```text
live-demo/
index.html
style.css
app.js
README.md
```

## License

MIT License. Copyright (c) 2026 Abdalmahmoud Adil Alnoor Suliman.
