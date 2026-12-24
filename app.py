#!/usr/bin/env python3
"""Clinic and salon booking system.

Developed by Abdalmahmoud Adil Alnoor Suliman.
Run: python3 app.py serve --port 8000
"""
import argparse
from pathlib import Path

from booking.db import init_db
from booking.server import serve

ROOT = Path(__file__).resolve().parent
DEFAULT_DB = ROOT / "data" / "booking.db"


def main():
    parser = argparse.ArgumentParser(description="Clinic and salon booking system")
    parser.add_argument("command", nargs="?", default="serve", choices=("serve", "init"))
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--db", default=str(DEFAULT_DB))
    parser.add_argument("--no-seed", action="store_true", help="Create an empty database")
    args = parser.parse_args()
    init_db(args.db, seed=not args.no_seed)
    print(f"Database ready: {args.db}")
    if args.command == "serve":
        serve(args.db, args.host, args.port)


if __name__ == "__main__":
    main()
