"""本地静态服务器：泵识学院（pump-academy）→ http://127.0.0.1:8766"""
import http.server
import os
import socket
import socketserver
import sys

PORT = 8766
os.chdir(os.path.dirname(os.path.abspath(__file__)))


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".svg": "image/svg+xml",
        ".webp": "image/webp",
        ".json": "application/json; charset=utf-8",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


def main():
    port = PORT
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            pass
    try:
        s = socket.socket()
        ip = s.getsockname()[0]
        s.close()
    except OSError:
        ip = "127.0.0.1"
    with Server(("0.0.0.0", port), Handler) as httpd:
        print(f"泵识学院: http://127.0.0.1:{port}/       局域网: http://{ip}:{port}/")
        print("Ctrl+C 退出")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
