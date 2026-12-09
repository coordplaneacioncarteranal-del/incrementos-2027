import http.server
import socketserver
import gzip
import os

PORT = 8765
PUBLIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "public")

class GzipHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=PUBLIC_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_GET(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            path = os.path.join(path, "index.html")
        accept_enc = self.headers.get("Accept-Encoding", "")
        if os.path.isfile(path) and "gzip" in accept_enc and path.endswith((".json", ".js", ".css", ".html")):
            with open(path, "rb") as f:
                data = f.read()
            compressed = gzip.compress(data, compresslevel=5)
            self.send_response(200)
            self.send_header("Content-Type", self.guess_type(path))
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Content-Length", str(len(compressed)))
            self.end_headers()
            self.wfile.write(compressed)
            return
        super().do_GET()

if __name__ == "__main__":
    with socketserver.TCPServer(("127.0.0.1", PORT), GzipHandler) as httpd:
        print(f"Servidor Incrementos 2027 activo en http://127.0.0.1:{PORT}")
        httpd.serve_forever()
