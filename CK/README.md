# CloudVault - Hệ Thống Chia Sẻ Tài Liệu

Ứng dụng web cho phép chia sẻ tài liệu trên mạng LAN.

---

## ⚡ Khởi Động Nhanh

### Mở 3 Terminal (PowerShell/CMD):

**Terminal 1 - Backend API:**
```bash
cd backend_api
python app.py
```

**Terminal 2 - Socket Server:**
```bash
cd socket_server
python server.py
```

**Terminal 3 - Frontend:**
```bash
cd frontend
python server.py
```

### Truy cập:
- **Local**: http://localhost:8000
- **LAN**: http://192.168.1.5:8000 (bạn bè cùng WiFi)

---

## 🎯 Tính Năng

- Upload file (chia chunks qua TCP socket)
- Search documents
- Favorites management
- Recently viewed
- Trash & restore
- LAN sharing
- User authentication

---

## 📁 Cấu Trúc

```
g:\LTM\CK\
├── backend_api/    (Flask API - Port 5000)
├── socket_server/  (TCP Server - Port 6000)
├── frontend/       (Website - Port 8000)
├── database/       (SQLite app.db)
├── storage/        (Uploaded files)
├── README.md       (File này)
└── RUN.txt         (Hướng dẫn chạy)
```

---

## 🔧 Công Nghệ

- **Frontend**: HTML + CSS + JavaScript
- **Backend**: Python Flask
- **Database**: SQLite
- **File Transfer**: TCP Socket
- **Auth**: JWT + bcrypt

---

## 📝 Sử Dụng

1. Mở 3 terminal (xem hướng dẫn trên)
2. Truy cập http://localhost:8000
3. Đăng ký / Đăng nhập
4. Upload file
5. Bạn bè cùng WiFi: http://YOUR_IP:8000

---

## ✅ Dùng Được

- ✅ Upload file (real-time progress)
- ✅ Search
- ✅ Favorites
- ✅ Recently viewed
- ✅ LAN sharing
- ✅ User auth

---

## 🛑 Dừng

Nhấn `Ctrl+C` ở mỗi terminal.

---

**Hệ thống sẵn sàng - Chỉ cần chạy!**

