"""Generate result preview images from seeded demo data.

Developed by Abdalmahmoud Adil Alnoor Suliman.
Images are dashboard previews based on sample data, not customer data.
"""
import sqlite3
import tempfile
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from PIL import Image, ImageDraw, ImageFont

from booking.db import init_db

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"
ASSETS.mkdir(exist_ok=True)


def font(size, bold=False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for candidate in candidates:
        if Path(candidate).exists():
            return ImageFont.truetype(candidate, size)
    return ImageFont.load_default()


def main():
    with tempfile.TemporaryDirectory() as tmp:
        db = Path(tmp) / "preview.db"
        init_db(db, seed=True)
        conn = sqlite3.connect(db)
        services = conn.execute(
            "SELECT name, price_sar, duration_minutes FROM services ORDER BY id"
        ).fetchall()
        counts = conn.execute(
            """SELECT b.business_type, COUNT(*) FROM appointments a
               JOIN providers p ON p.id=a.provider_id
               JOIN businesses b ON b.id=p.business_id GROUP BY b.business_type"""
        ).fetchall()
        conn.close()

    # Chart image
    names = [row[0].replace(" Consultation", "") for row in services]
    prices = [row[1] for row in services]
    plt.figure(figsize=(11, 5.8))
    bars = plt.barh(names, prices, color=["#0f766e", "#14b8a6", "#f59e0b", "#f97316", "#2563eb", "#38bdf8"])
    plt.xlabel("Price (SAR)")
    plt.title("Clinic and Salon Services: sample catalogue\nDeveloped by Abdalmahmoud Adil Alnoor Suliman")
    for bar, price in zip(bars, prices):
        plt.text(price + 6, bar.get_y() + bar.get_height() / 2, f"{price:.0f} SAR", va="center")
    plt.xlim(0, max(prices) * 1.18)
    plt.tight_layout()
    plt.savefig(ASSETS / "services-chart.png", dpi=170)
    plt.close()

    # Dashboard preview image
    image = Image.new("RGB", (1400, 900), "#f4f7f7")
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 1400, 250), fill="#0f766e")
    draw.text((70, 55), "BookCare", font=font(54, True), fill="white")
    draw.text((70, 130), "Clinic and Salon Booking System", font=font(38, True), fill="white")
    draw.text((70, 190), "Developed by Abdalmahmoud Adil Alnoor Suliman", font=font(25), fill="#ccfbf1")
    cards = [
        ("Businesses", "3", "2 clinics · 1 salon"),
        ("Providers", "4", "Doctors and stylists"),
        ("Services", str(len(services)), "30 to 75 minutes"),
        ("Sample bookings", str(sum(row[1] for row in counts)), "Seeded demo data"),
    ]
    x = 70
    for title, value, note in cards:
        draw.rounded_rectangle((x, 300, x + 290, 500), radius=24, fill="white", outline="#dbe4e4", width=2)
        draw.text((x + 28, 330), title, font=font(25, True), fill="#64748b")
        draw.text((x + 28, 380), value, font=font(64, True), fill="#0f766e")
        draw.text((x + 28, 455), note, font=font(22), fill="#334155")
        x += 320
    draw.rounded_rectangle((70, 550, 1330, 820), radius=24, fill="white", outline="#dbe4e4", width=2)
    draw.text((105, 585), "Real working features", font=font(34, True), fill="#14213d")
    features = [
        "Customer, provider and admin accounts with secure password hashing",
        "Live availability, working hours and double booking prevention",
        "REST API, SQLite database, Arabic and English web interface",
        "Cancel bookings, provider schedule and admin statistics",
    ]
    y = 645
    for feature in features:
        draw.ellipse((110, y + 8, 126, y + 24), fill="#14b8a6")
        draw.text((145, y), feature, font=font(25), fill="#334155")
        y += 42
    draw.text((70, 850), "Preview based on sample demo data. Run locally with: python3 app.py serve --port 8000",
              font=font(21), fill="#64748b")
    image.save(ASSETS / "dashboard-preview.png")
    print("Created assets/dashboard-preview.png and assets/services-chart.png")


if __name__ == "__main__":
    main()
