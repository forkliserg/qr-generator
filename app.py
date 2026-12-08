import http.server
import socketserver
import os

PORT = 8000

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/studio' or self.path == '/studio/':
            self.path = '/studio/index.html'
        return super().do_GET()

os.chdir(os.path.dirname(os.path.abspath(__file__)))

print(f"Сервер запущен: http://localhost:{PORT}")
print(f"Главная: http://localhost:{PORT}/")
print(f"Студия: http://localhost:{PORT}/studio")
print("Для остановки нажмите Ctrl+C")

with socketserver.TCPServer(("", PORT), MyHandler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nСервер остановлен.")