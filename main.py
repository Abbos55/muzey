"""
🏛️ Muzeycha — 3D Virtual Muzey Platformasi
PyCharm uchun asosiy ishga tushiruvchi fayl (main.py)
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

# Loyiha asosiy papkasini yo'lga qo'shish
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE_DIR)

from server import run_server

def auto_open_browser(port):
    time.sleep(1.2)
    url = f"http://localhost:{port}"
    print(f"\n🚀 Brauzer ochilmoqda: {url}")
    webbrowser.open(url)

if __name__ == '__main__':
    PORT = 8080
    print("=" * 62)
    print("       🏛️ MUZEYCHA - 3D VIRTUAL MUZEY PLATFORMASI")
    print("=" * 62)
    print(f"Server manzili : http://localhost:{PORT}")
    print("Dasturni to'xtatish : PyCharm konsolidagi qizil (Stop ⏹) tugma")
    print("=" * 62)

    # Brauzerda avtomatik ochish
    threading.Thread(target=auto_open_browser, args=(PORT,), daemon=True).start()

    # Serverni ishga tushirish
    run_server(PORT)
