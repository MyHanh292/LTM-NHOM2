#!/usr/bin/env python3
"""
Frontend HTTP Server for CloudVault
Binds to 0.0.0.0 to allow LAN access (IPv4 only)
"""

import http.server
import socketserver
import os
import sys
import socket

PORT = 8000
# Serve from 'web' subdirectory
DIRECTORY = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'web')

# Force IPv4 binding only
socketserver.TCPServer.allow_reuse_address = True
class IPv4TCPServer(socketserver.TCPServer):
    address_family = socket.AF_INET

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    
    def log_message(self, format, *args):
        print(f"[{self.log_date_time_string()}] {format % args}")

def run_server():
    # Bind to all IPv4 interfaces (0.0.0.0) so it's accessible from LAN
    with IPv4TCPServer(("0.0.0.0", PORT), MyHTTPRequestHandler) as httpd:
        print(f"🚀 Frontend Server running on 0.0.0.0:{PORT}")
        print(f"📡 Accessible from:")
        print(f"   - Local: http://localhost:{PORT}")
        print(f"   - LAN: http://192.168.1.X:{PORT} (check your IP)")
        print(f"📁 Serving from: {DIRECTORY}")
        print(f"⏹️  Press Ctrl+C to stop\n")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n✅ Server stopped")
            sys.exit(0)

if __name__ == "__main__":
    # Make sure we're in the right directory
    os.chdir(DIRECTORY)
    run_server()
