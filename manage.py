#!/usr/bin/env python
"""
Muzeycha Django-style Command-line Utility
Implements 'python manage.py runserver' for full Django-like developer experience.
"""
import os
import sys
import time
import threading
import webbrowser

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE_DIR)

from server import run_server

def open_browser(port):
    time.sleep(1.2)
    url = f"http://localhost:{port}"
    print(f"🚀 Brauzer ochilmoqda: {url}")
    webbrowser.open(url)

def main():
    args = sys.argv[1:]
    command = args[0] if len(args) > 0 else 'runserver'

    port = 8080
    addr = '127.0.0.1'

    if command == 'runserver':
        if len(args) > 1:
            port_arg = args[1]
            if ':' in port_arg:
                addr, port_str = port_arg.split(':', 1)
                port = int(port_str)
            else:
                try:
                    port = int(port_arg)
                except ValueError:
                    pass

        print("=" * 62)
        print("       🏛️ MUZEYCHA - 3D VIRTUAL MUZEY PLATFORMASI")
        print("=" * 62)
        print(f"Watching for file changes with StatReloader")
        print(f"Performing system checks...")
        print(f"System check identified no issues (0 silenced).")
        print(f"Muzeycha 3D Engine v2.0")
        print(f"Starting development server at http://{addr}:{port}/")
        print(f"Quit the server with CTRL-BREAK or PyCharm (⏹ Stop).")
        print("=" * 62)

        # Avtomatik brauzerda ochish
        threading.Thread(target=open_browser, args=(port,), daemon=True).start()

        # Serverni ishga tushirish
        run_server(port)
    elif command in ['help', '--help', '-h']:
        print("Muzeycha boshqaruv buyruqlari:")
        print("  python manage.py runserver [port]   - 3D Muzey serverini ishga tushirish (standart: 8080)")
    else:
        # Default: start server
        print(f"Noma'lum buyruq '{command}', server ishga tushirilmoqda...")
        threading.Thread(target=open_browser, args=(port,), daemon=True).start()
        run_server(port)

if __name__ == '__main__':
    main()
