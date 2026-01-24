"""
Simple Python static server helper.
Usage:
  python serve.py 8000
Opens http://localhost:PORT in the default browser.
"""
import http.server
import socketserver
import webbrowser
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    url = f'http://localhost:{PORT}/'
    print(f"Serving at {url}")
    try:
        webbrowser.open(url)
    except Exception:
        pass
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\nServer stopped')
        httpd.server_close()
