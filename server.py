import os
import sys
import json
import base64
import time
import mimetypes

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')
from http.server import HTTPServer, BaseHTTPRequestHandler
from socketserver import ThreadingMixIn
from urllib.parse import urlparse, parse_qs

class ThreadedHTTPServer(ThreadingMixIn, HTTPServer):
    daemon_threads = True
    allow_reuse_address = True

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PUBLIC_DIR = os.path.join(BASE_DIR, 'public')
CONFIG_FILE = os.path.join(BASE_DIR, 'config.json')
UPLOADS_DIR = os.path.join(PUBLIC_DIR, 'uploads')
os.makedirs(UPLOADS_DIR, exist_ok=True)

mimetypes.add_type('model/gltf-binary', '.glb')
mimetypes.add_type('image/webp', '.webp')
mimetypes.add_type('audio/mpeg', '.mp3')
mimetypes.add_type('application/javascript', '.js')
mimetypes.add_type('video/mp4', '.mp4')
mimetypes.add_type('video/webm', '.webm')
mimetypes.add_type('video/quicktime', '.mov')

class MuzeychaHandler(BaseHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == '/api/config':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.end_headers()
            if os.path.exists(CONFIG_FILE):
                with open(CONFIG_FILE, 'rb') as f:
                    self.wfile.write(f.read())
            else:
                self.wfile.write(b'{}')
            return

        if path == '/' or path == '/index.html' or path == '/view':
            filepath = os.path.join(PUBLIC_DIR, 'index.html')
        else:
            rel_path = path.lstrip('/')
            filepath = os.path.join(PUBLIC_DIR, rel_path)

        if os.path.exists(filepath) and os.path.isfile(filepath):
            mime_type, _ = mimetypes.guess_type(filepath)
            if not mime_type:
                mime_type = 'application/octet-stream'

            file_size = os.path.getsize(filepath)
            
            # Simple Range request support for audio
            range_header = self.headers.get('Range')
            if range_header and range_header.startswith('bytes=') and (mime_type.startswith('audio') or mime_type.startswith('video')):
                try:
                    ranges = range_header.replace('bytes=', '').split('-')
                    start = int(ranges[0]) if ranges[0] else 0
                    end = int(ranges[1]) if ranges[1] else file_size - 1
                    if end >= file_size:
                        end = file_size - 1
                    length = end - start + 1

                    self.send_response(206)
                    self.send_header('Content-Type', mime_type)
                    self.send_header('Content-Range', f'bytes {start}-{end}/{file_size}')
                    self.send_header('Content-Length', str(length))
                    self.send_header('Accept-Ranges', 'bytes')
                    self.end_headers()

                    with open(filepath, 'rb') as f:
                        f.seek(start)
                        self.wfile.write(f.read(length))
                    return
                except Exception:
                    pass

            self.send_response(200)
            self.send_header('Content-Type', mime_type)
            self.send_header('Content-Length', str(file_size))
            self.send_header('Accept-Ranges', 'bytes')
            self.end_headers()

            with open(filepath, 'rb') as f:
                while chunk := f.read(65536):
                    try:
                        self.wfile.write(chunk)
                    except BrokenPipeError:
                        break
        else:
            self.send_response(404)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.end_headers()
            self.wfile.write(b'404 Not Found')

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        content_length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(content_length)

        if path == '/api/config':
            try:
                data = json.loads(post_data.decode('utf-8'))
                with open(CONFIG_FILE, 'w', encoding='utf-8') as f:
                    json.dump(data, f, ensure_ascii=False, indent=2)
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(b'{"success": true}')
            except Exception as e:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode('utf-8'))
            return

        if path == '/api/upload':
            try:
                body = json.loads(post_data.decode('utf-8'))
                img_data = body.get('data', '')
                filename = body.get('filename', f'upload_{int(time.time()*1000)}.jpg')

                if ',' in img_data:
                    img_data = img_data.split(',', 1)[1]

                binary_data = base64.b64decode(img_data)
                safe_name = f"photo_{int(time.time()*1000)}_{os.path.basename(filename)}"
                dest_path = os.path.join(UPLOADS_DIR, safe_name)
                with open(dest_path, 'wb') as f:
                    f.write(binary_data)

                url = f"/uploads/{safe_name}"
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'success': True, 'url': url}).encode('utf-8'))
            except Exception as e:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode('utf-8'))
            return

        self.send_response(404)
        self.end_headers()

def run_server(port=8080):
    for p in range(port, port + 10):
        try:
            server = ThreadedHTTPServer(('0.0.0.0', p), MuzeychaHandler)
            print(f"Muzeycha server ishga tushdi: http://localhost:{p}")
            print(f"Ishchi katalog: {PUBLIC_DIR}")
            server.serve_forever()
            break
        except OSError:
            print(f"Port {p} band, keyingisi tekshirilmoqda...")

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    run_server(port)
