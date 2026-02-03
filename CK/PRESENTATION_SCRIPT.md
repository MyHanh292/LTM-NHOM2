═══════════════════════════════════════════════════════════════════════════════
        KỊCH BẢN THUYẾT TRÌNH ĐỀ TÀI: LẬP TRÌNH ỨNG DỤNG UPLOAD FILE
                        HỆ THỐNG: CloudVault
═══════════════════════════════════════════════════════════════════════════════

👤 DIỄN GIẢ: [Tên thành viên]
⏱️ THỜI GIAN: ~20 phút (Slide) + 10 phút Demo

═══════════════════════════════════════════════════════════════════════════════
SLIDE 1: MỞ ĐẦU (Tiêu đề)
═══════════════════════════════════════════════════════════════════════════════

🎤 LỜI NÓI:

"Chào thầy và tất cả các bạn. Mình là [Tên], đại diện cho Nhóm [Số nhóm]. 

Hôm nay, nhóm mình được chia sẻ về đề tài cuối kỳ môn Lập trình mạng: 
'Lập trình ứng dụng Upload File - Hệ thống CloudVault'.

Đề tài này được thực hiện dưới sự hướng dẫn của thầy Bùi Dương Thế.

Cảm ơn thầy và các bạn đã dành thời gian theo dõi."

⏸️ PAUSE - Chuyển slide

═══════════════════════════════════════════════════════════════════════════════
SLIDE 2: MỤC LỤC (Nội dung thuyết trình)
═══════════════════════════════════════════════════════════════════════════════

📋 CÁC SLIDE:
1. Mở đầu
2. Mục lục
3. Tổng quan vấn đề
4. Mục tiêu & Phạm vi
5. Kiến trúc hệ thống
6. Database Schema
7. Quy trình Upload (Chunking + Socket)
8. Bảo mật (JWT + bcrypt)
9. Thực nghiệm môi trường
10-19. Demo trực tiếp

🎤 LỜI NÓI:

"Để mọi người tiện theo dõi, bài thuyết trình của nhóm mình sẽ gồm 4 phần chính:

Phần 1 là Tổng quan vấn đề - để hiểu tại sao nhóm chọn đề tài này.

Phần 2 là Phân tích và Thiết kế hệ thống - phần quan trọng nhất, nơi chúng ta 
tìm hiểu cách hệ thống hoạt động ở mức độ lập trình mạng.

Phần 3 là Thực nghiệm và Demo hệ thống - để thấy trực tiếp CloudVault chạy 
trên thực tế.

Và phần 4 cuối cùng là hướng phát triển trong tương lai.

Mời thầy và các bạn cùng bắt đầu!"

⏸️ PAUSE - Chuyển slide

═══════════════════════════════════════════════════════════════════════════════
SLIDE 3: TỔNG QUAN VẤN ĐỀ
═══════════════════════════════════════════════════════════════════════════════

📍 HÌNH ẢNH: Ứng dụng lưu trữ file trực tuyến (Google Drive, Studocu, Dropbox)

🎤 LỜI NÓI:

"Trước tiên, hãy cùng nhìn vào thực tế hiện nay...

Chúng ta đều thấy nhu cầu upload và chia sẻ tài liệu là một phần không thể 
thiếu của internet. Mỗi ngày, hàng triệu người dùng tải lên các file quan 
trọng lên các nền tảng như Google Drive, Studocu hay Dropbox.

Tuy nhiên, các hệ thống thực tế thường che giấu đi những lớp xử lý mạng 
bên dưới - chúng ta chỉ thấy thanh progress bar mà không biết điều gì đang 
diễn ra phía sau.

Với đề tài này, mục tiêu lớn nhất của nhóm mình không chỉ là tạo ra một app 
chạy được, mà còn là để thấu hiểu bản chất quá trình truyền nhận file ở tầng 
vận chuyển (Transport Layer) diễn ra như thế nào.

Cụ thể: Tại sao phải chia nhỏ file? Làm sao để đảm bảo file không bị hỏng? 
Khi mất kết nối thì sao? Đó chính là những câu hỏi mà nhóm mình đã tìm hiểu 
và giải quyết."

⏸️ PAUSE - Chuyển slide

═══════════════════════════════════════════════════════════════════════════════
SLIDE 4: MỤC TIÊU & PHẠM VI
═══════════════════════════════════════════════════════════════════════════════

📋 NỘI DUNG SLIDE:
✅ Mục tiêu chính
  • Xây dựng hệ thống Upload file với Socket TCP
  • Hỗ trợ file dung lượng lớn qua Chunking
  • Đảm bảo dữ liệu toàn vẹn (TCP/IP reliability)
  • Bảo mật xác thực người dùng (JWT + bcrypt)
  • Quản lý tài liệu cá nhân (Favorites, Trash, Recently Viewed)

📍 Phạm vi hiện tại:
  • Môi trường LAN/Localhost
  • Chạy trên Windows
  • Ưu tiên tính năng kỹ thuật trước giao diện

🎤 LỜI NÓI:

"Để hiện thực hóa mục tiêu đó, nhóm đã đặt ra những mục tiêu cụ thể sau:

Thứ nhất: Xây dựng một hệ thống quản lý tài liệu đơn giản nhưng hoàn chỉnh 
từ quan điểm lập trình mạng.

Thứ hai: Sử dụng Socket TCP để đảm bảo dữ liệu truyền đi toàn vẹn. TCP là 
giao thức Connection-Oriented, đảm bảo mỗi gói tin (packet) được sắp xếp 
đúng thứ tự.

Thứ ba: Xử lý file dung lượng lớn bằng cách chia nhỏ thành các phần 
(chunks), mỗi phần ~65KB. Điều này giúp tiết kiệm bộ nhớ và giảm lỗi truyền.

Thứ tư: Bảo mật xác thực bằng JWT Token - phương pháp hiện đại, không cần 
lưu session trên server.

Thứ năm: Cung cấp các tính năng quản lý như yêu thích, thùng rác, xem gần đây 
để tối ưu trải nghiệm người dùng.

Hiện tại, nhóm ưu tiên hoàn thiện tính năng kỹ thuật trước giao diện, 
và chạy trong môi trường LAN/Localhost để dễ kiểm thử."

⏸️ PAUSE - Chuyển slide

═══════════════════════════════════════════════════════════════════════════════
SLIDE 5: KIẾN TRÚC HỆ THỐNG (Overview)
═══════════════════════════════════════════════════════════════════════════════

📍 HÌNH ẢNH: Sơ đồ kiến trúc 3 tầng

    ┌─────────────────────────────┐
    │      FRONTEND (Port 8000)   │
    │   HTML + CSS + JavaScript   │
    │  • Login/Register           │
    │  • Upload Interface         │
    │  • Document Management      │
    └──────────────┬──────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
    HTTP/REST            TCP Socket
    (REST API)           (File Transfer)
        │                     │
    ┌───▼──────────────┐  ┌──▼──────────────┐
    │ BACKEND API      │  │ SOCKET SERVER   │
    │ (Flask, Port 5000)  │ (Python, Port 6000)
    │                 │  │                │
    │ • Auth          │  │ • Receive      │
    │ • CRUD ops      │  │   chunks       │
    │ • Search        │  │ • Write to     │
    └────────┬────────┘  │   disk         │
             │           └────────┬───────┘
             │                    │
             └────────┬───────────┘
                      │
            ┌─────────▼──────────┐
            │    DATABASE        │
            │  (SQLite, app.db)  │
            │                    │
            │ • users            │
            │ • documents        │
            │ • tags             │
            │ • favorites        │
            │ • trash            │
            └────────────────────┘

🎤 LỜI NÓI:

"Vậy thì kiến trúc bên dưới của ứng dụng trông như thế nào?

Như các bạn thấy trên sơ đồ, hệ thống CloudVault được chia thành 3 tầng:

TẦNG 1 - Frontend: Giao diện web bằng HTML, CSS, JavaScript. Đây là nơi 
người dùng tương tác - đăng nhập, upload file, xem tài liệu, etc.

TẦNG 2 - Backend có 2 phần:
  (a) Backend API (Flask): Chạy trên Port 5000, xử lý các yêu cầu thông thường 
      như xác thực người dùng, quản lý tài liệu (CRUD), tìm kiếm.
  
  (b) Socket Server: Chạy trên Port 6000, đây là thành phần chuyên trách 
      nhận file chunks từ client qua Socket TCP.

TẦNG 3 - Database: SQLite (file-based), lưu trữ dữ liệu người dùng, metadata 
tài liệu, danh sách yêu thích, thùng rác.

Tại sao dùng cách này? Vì nó tách riêng trách nhiệm:
  • API chịu trách nhiệm logic
  • Socket Server chuyên xử lý transfer
  • Database tập trung quản lý dữ liệu
  
Cách thiết kế này giúp hệ thống dễ bảo trì và mở rộng."

⏸️ PAUSE - Chuyển slide

═══════════════════════════════════════════════════════════════════════════════
SLIDE 6: DATABASE SCHEMA (Cấu trúc dữ liệu)
═══════════════════════════════════════════════════════════════════════════════

📋 NỘI DUNG SLIDE:

[Hiển thị các bảng SQL]

Bảng USERS:
  id | email | name | password_hash | created_at

Bảng DOCUMENTS:
  id | filename | user_id | description | file_size | file_path | created_at | is_deleted

Bảng TAGS:
  id | name

Bảng DOCUMENT_TAGS:
  document_id | tag_id

Bảng FAVORITES:
  id | user_id | document_id | created_at

Bảng TRASH:
  id | document_id | user_id | deleted_at

🎤 LỜI NÓI:

"Tiếp theo là cấu trúc database của hệ thống.

Bảng USERS lưu thông tin người dùng: email (định danh duy nhất), tên, 
password được mã hóa (bcrypt), và thời gian tạo.

Bảng DOCUMENTS là trung tâm - chứa metadata của mỗi file được upload: 
tên file, user_id (người sở hữu), mô tả, kích thước, đường dẫn lưu trữ 
trên server, và cờ is_deleted để soft-delete.

Bảng TAGS và DOCUMENT_TAGS cho phép gắn nhãn cho tài liệu - giúp tìm kiếm 
và phân loại.

Bảng FAVORITES liên kết user với những tài liệu họ đánh dấu.

Bảng TRASH lưu các tài liệu đã xóa với thời gian xóa - cho phép khôi phục.

Thiết kế này tuân theo chuẩn 3NF (Third Normal Form) để tránh lặp dữ liệu 
và đảm bảo tính toàn vẹn."

⏸️ PAUSE - Chuyển slide

═══════════════════════════════════════════════════════════════════════════════
SLIDE 7: QUY TRÌNH UPLOAD FILE (Chunking)
═══════════════════════════════════════════════════════════════════════════════

📍 HÌNH ẢNH: Sơ đồ chia file thành chunks

    File: 10 MB
    │
    ├─ Chunk 1 (65KB) ──┐
    ├─ Chunk 2 (65KB) ──┤
    ├─ Chunk 3 (65KB) ──┤──► Socket Server ──► Disk Storage
    ├─ ...              ├─► (TCP, Port 6000)
    └─ Chunk N (65KB) ──┘

    Progress: 15% | 25% | 50% | 75% | 100%

🎤 LỜI NÓI:

"Đây chính là trọng tâm của ứng dụng - quy trình upload file qua Socket.

Thay vì gửi file '16 khúc' (nguyên khối) dung lượng 10MB như vậy, nhóm 
sử dụng một kỹ thuật gọi là Chunking:

File sẽ được chia thành các phần nhỏ, mỗi phần ~65KB. Ví dụ một file 10MB 
sẽ được chia thành khoảng 150 chunks.

Lợi ích của cách này:

1️⃣ Giảm lỗi truyền: Nếu một chunk bị lỗi, ta chỉ cần gửi lại chunk đó 
   thay vì toàn bộ file.

2️⃣ Tiết kiệm RAM: Server không cần load toàn bộ 10MB vào bộ nhớ, 
   chỉ cần xử lý 65KB ở một thời điểm.

3️⃣ Hiển thị Progress: Ta có thể tính toán % hoàn thành dễ dàng.

Kỹ thuật này gọi là Streaming - có nghĩa là dữ liệu được gửi liên tục, 
từng phần một, chứ không chờ toàn bộ sẵn sàng.

Mỗi chunk được gửi qua TCP Socket (Port 6000) - đảm bảo mỗi gói tin 
đều được server nhận và sắp xếp đúng thứ tự."

⏸️ PAUSE - Chuyển slide

═══════════════════════════════════════════════════════════════════════════════
SLIDE 8: BẢO MẬT - JWT & BCRYPT
═══════════════════════════════════════════════════════════════════════════════

📋 NỘI DUNG SLIDE:

JWT (JSON Web Token):
  ┌──────────────────────────────────────────────┐
  │ eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...      │
  │ └─ Header    └─ Payload   └─ Signature      │
  └──────────────────────────────────────────────┘

  Luồng:
  1. User login → Server tạo JWT
  2. JWT được lưu trên client
  3. Mỗi request kèm JWT
  4. Server verify JWT → cho phép hoặc từ chối

BCRYPT (Password Hashing):
  Plain password: "123456"
         │
         ▼
  Hash + Salt: "$2b$12$N9qo8uLOickgx2ZMRZoHyeIrn8XlgO17XqcJqKOd..."
         │
    Lưu vào DB (không lưu password gốc)

🎤 LỜI NÓI:

"Bảo mật là yếu tố vô cùng quan trọng khi xử lý dữ liệu người dùng.

Nhóm sử dụng 2 công nghệ chính:

🔐 JWT (JSON Web Token):
Thay vì lưu session phức tạp trên server, nhóm dùng JWT - một token 
chứa thông tin người dùng được mã hóa.

Quá trình: Khi user login, server tạo JWT và gửi về. Client lưu token này.
Mỗi lần gửi request (upload, search, etc), client kèm theo token.
Server verify token - nếu hợp lệ, cho phép. Nếu không, từ chối.

Ưu điểm: Không cần lưu session trên server, giảm tải, dễ scale.

🔒 BCRYPT (Password Hashing):
Khi user nhập password, server không lưu password gốc vào database.
Thay vào đó, dùng BCRYPT để hash password + salt ngẫu nhiên.
Hash này được lưu vào database.

Khi login, server hash password người dùng nhập, rồi so sánh với hash 
lưu trữ.

Ưu điểm: Ngay cả nếu database bị leak, attacker cũng không thể biết 
password gốc (BCRYPT là irreversible).

Cách thiết kế này đảm bảo an toàn dữ liệu người dùng ở mức cao nhất."

⏸️ PAUSE - Chuyển slide

═══════════════════════════════════════════════════════════════════════════════
SLIDE 9: THỰC NGHIỆM - MÔI TRƯỜNG & CÔNG CỤ
═══════════════════════════════════════════════════════════════════════════════

📋 NỘI DUNG SLIDE:

Hệ điều hành: Windows 10/11
Ngôn ngữ: Python 3.8+
Backend Framework: Flask
Socket: Python raw TCP socket
Database: SQLite (app.db)
Frontend: HTML5 + CSS3 + Vanilla JavaScript
Port: 
  - Frontend: 8000 (HTTP Server)
  - API Backend: 5000 (Flask)
  - Socket Server: 6000 (TCP)

Cấu trúc thư mục:
  g:\LTM\CK\
  ├── backend_api/      (Flask API)
  ├── socket_server/    (TCP Server)
  ├── frontend/         (HTML/CSS/JS)
  ├── database/         (SQLite app.db)
  └── storage/          (Upload files)

🎤 LỜI NÓI:

"Sau khi đã hiểu kiến trúc, mời thầy và các bạn cùng tìm hiểu môi trường 
thực nghiệm của nhóm.

Hệ điều hành: Windows (để tương tác được với hầu hết users).

Ngôn ngữ: Python - vì vừa dễ học, vừa có thư viện support mạnh (Flask, 
socket) vừa nhanh prototyping.

Backend: Flask - một microframework tối giản nhưng đủ mạnh cho ứng dụng này.

Socket: Nhóm dùng Python raw socket API (module socket) để tạo TCP Server 
chuyên xử lý upload.

Database: SQLite - file-based, không cần server MySQL/PostgreSQL riêng, 
dễ backup và deploy.

Frontend: HTML5, CSS3, JavaScript vanilla (không dùng framework nặng 
như React hay Vue).

Mỗi thành phần chạy trên port riêng:
  • Port 8000 cho giao diện web
  • Port 5000 cho API
  • Port 6000 cho Socket Server

Toàn bộ code được tổ chức rõ ràng - dễ maintain, dễ mở rộng, dễ triển khai 
trên LAN."

⏸️ PAUSE - Chuyển slide

═══════════════════════════════════════════════════════════════════════════════
SLIDE 10+: PHẦN DEMO TRỰC TIẾP
═══════════════════════════════════════════════════════════════════════════════

🎤 LỜI CHUYỂN TIẾP:

"Thưa thầy và các bạn, nãy giờ chúng ta đã xem qua các hình ảnh và lý thuyết 
trên slide. Để chứng minh những tính năng vừa được trình bày hoạt động mượt 
mà như thế nào, ngay bây giờ, nhóm mình xin phép thực hiện Demo trực tiếp 
trên ứng dụng web CloudVault.

Mời thầy và các bạn cùng quan sát."

─────────────────────────────────────────────────────────────────────────────

DEMO FLOW:

1️⃣ MỞ HỆ THỐNG - TRƯỚC KHI ĐĂNG NHẬP
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Mở browser
  • Nhập: http://localhost:8000
  • Trang hiển thị giao diện Đăng nhập

🎤 LỜI NÓI:

"Đầu tiên, khi người dùng truy cập vào hệ thống CloudVault, sẽ thấy trang 
Đăng nhập.

Trên trang này có 2 lựa chọn:
  • Đăng nhập nếu đã có tài khoản
  • Đăng ký tài khoản mới nếu chưa có

Khi chưa đăng nhập, hệ thống sẽ khóa toàn bộ các chức năng khác (upload, 
xem tài liệu, yêu thích, etc) để đảm bảo bảo mật - chỉ người dùng đã được 
xác thực mới có quyền truy cập dữ liệu."

─────────────────────────────────────────────────────────────────────────────

2️⃣ ĐĂNG KÝ TÀI KHOẢN
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Click nút "Đăng ký" hoặc "Chưa có tài khoản?"
  • Điền form: email, password, confirm password, tên
  • Click "Register"
  • Hiển thị: "Đăng ký thành công"

🎤 LỜI NÓI:

"Em sẽ tiến hành đăng ký một tài khoản mới.

Thông tin cần điền:
  • Email: định danh duy nhất của người dùng
  • Password: mật khẩu sẽ được BCRYPT mã hóa trước khi lưu
  • Confirm Password: xác nhận mật khẩu
  • Tên: tên hiển thị của người dùng

Sau khi click Đăng ký, server sẽ:
  1. Kiểm tra email đã tồn tại chưa
  2. Hash password bằng BCRYPT
  3. Lưu vào bảng USERS trong database
  4. Trả về thông báo thành công

Dữ liệu được lưu vào SQLite - chúng ta có thể kiểm tra file app.db 
nếu muốn xem trực tiếp."

─────────────────────────────────────────────────────────────────────────────

3️⃣ ĐĂNG NHẬP
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Quay lại trang Login
  • Nhập email đã đăng ký
  • Nhập password
  • Click "Login"

🎤 LỜI NÓI:

"Tiếp theo, em sẽ đăng nhập bằng tài khoản vừa tạo.

Quá trình đăng nhập:
  1. Frontend gửi POST request đến /api/login kèm email + password
  2. Backend kiểm tra email tồn tại
  3. Backend hash password nhập vào, so sánh với hash lưu trữ
  4. Nếu match, server tạo JWT token
  5. Token được gửi về client
  6. Client lưu token (vào localStorage hoặc sessionStorage)
  7. Mỗi request sau này sẽ kèm theo token này

Khi đăng nhập thành công, page sẽ chuyển hướng sang trang chủ."

─────────────────────────────────────────────────────────────────────────────

4️⃣ TRANG CHỦ SAU KHI ĐĂNG NHẬP
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Hiển thị trang chủ (Documents)
  • Chỉ vào các nút: Upload, Search, Favorites, Recently Viewed, Trash, Settings

🎤 LỜI NÓI:

"Sau khi đăng nhập thành công, user sẽ thấy trang chủ - danh sách các 
tài liệu công khai (public documents) từ tất cả người dùng.

Tại đây user có thể:
  • Upload tài liệu mới (nút Upload)
  • Tìm kiếm tài liệu (Search)
  • Xem danh sách yêu thích (Favorites)
  • Xem các file vừa xem (Recently Viewed)
  • Quản lý thùng rác (Trash)
  • Cài đặt tài khoản (Settings)

Điểm đáng chú ý: Mỗi lần user thao tác, hệ thống sẽ kèm JWT token 
trong request header - server verify token trước khi xử lý. Nếu token 
hết hạn hoặc không hợp lệ, server sẽ từ chối và yêu cầu login lại."

─────────────────────────────────────────────────────────────────────────────

5️⃣ TRANG UPLOAD FILE
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Click nút "Upload"
  • Chọn file (hoặc kéo thả file)
  • Thấy dialog chọn file
  • Chọn file nhỏ đầu tiên (ví dụ: test.txt, 5MB)

🎤 LỜI NÓI:

"Giờ em sẽ demo chức năng upload file - phần quan trọng nhất.

Frontend cung cấp 2 cách để chọn file:
  • Click nút chọn file
  • Hoặc kéo thả (drag & drop) file vào area

Điều đặc biệt: Trước khi upload thực sự, hệ thống sẽ:
  1. Gửi POST request tới /api/upload/init (khởi tạo upload)
  2. Backend trả lại upload_id (ID duy nhất cho phiên upload này)
  3. Frontend dùng upload_id này để gắn với tất cả chunks

Lý do: Nếu user upload 2 file cùng lúc, server cần biết chunk nào 
thuộc file nào. Upload_id giúp phân biệt."

─────────────────────────────────────────────────────────────────────────────

6️⃣ UPLOAD ĐANG DIỄN RA - HIỂN THỊ PROGRESS
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Thấy thanh progress bar
  • Thấy % hoàn thành (15% → 25% → 50% → 75% → 100%)
  • Thấy thời gian (HH:MM:SS)
  • Thấy tốc độ transfer (KB/s hoặc MB/s)

🎤 LỜI NÓI:

"Khi upload bắt đầu, frontend sẽ chia file thành chunks.

Với file 5MB:
  • Chia thành: 5000KB / 65KB ≈ 77 chunks
  • Mỗi chunk được gửi lần lượt qua TCP Socket (Port 6000)

Quá trình xảy ra liên tục - frontend gửi chunk 1, socket server nhận 
và ghi vào disk, rồi gửi ACK (Acknowledgement) về. Frontend thấy ACK, 
tiếp tục gửi chunk 2, vv.

Trong lúc đó, frontend tính toán và hiển thị:
  • % đã upload
  • Thời gian còn lại (dự tính)
  • Tốc độ transfer hiện tại

Điều này tạo trải nghiệm tốt cho user - họ biết mình phải chờ bao lâu."

─────────────────────────────────────────────────────────────────────────────

7️⃣ UPLOAD HOÀN THÀNH
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Progress bar đạt 100%
  • Hiển thị: "✅ Tải lên thành công!"
  • Page tự động chuyển sang "Tài liệu của tôi" sau 2 giây

🎤 LỜI NÓI:

"Khi 100% chunk được gửi, backend sẽ:
  1. Gộp tất cả chunks lại thành file nguyên bản
  2. Lưu vào folder storage/uploads/
  3. Thêm metadata vào bảng DOCUMENTS (filename, file_size, user_id, etc)
  4. Trả về thông báo thành công

Frontend thấy thông báo, hiển thị ✅ Tải lên thành công! rồi tự động 
chuyển sang trang 'Tài liệu của tôi' để user xem file vừa upload."

─────────────────────────────────────────────────────────────────────────────

8️⃣ TRANG 'TÀI LIỆU CỦA TÔI'
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Thấy danh sách file vừa upload
  • Chỉ vào file: tên, dung lượng, ngày upload, actions (sửa/xóa)

🎤 LỜI NÓI:

"Đây là trang quản lý toàn bộ tài liệu cá nhân của người dùng.

Tại đây user có thể:
  • Xem thông tin file: tên, kích thước, ngày upload
  • Chỉnh sửa metadata: mô tả, tags
  • Xóa file (đưa vào thùng rác, không xóa vĩnh viễn)
  • Tải xuống file

Mỗi hành động sẽ gửi request tới API kèm JWT token để verify quyền 
(chỉ chủ sở hữu file mới có quyền sửa/xóa)."

─────────────────────────────────────────────────────────────────────────────

9️⃣ CHỈNH SỬA THÔNG TIN FILE
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Click vào file muốn chỉnh sửa
  • Thấy form: tên file, mô tả, tags
  • Sửa thông tin
  • Click "Lưu"

🎤 LỜI NÓI:

"Em sẽ demo chỉnh sửa metadata của file.

User có thể cập nhật:
  • Tên file
  • Mô tả (description)
  • Tags (nhãn để phân loại)

Khi click Lưu, frontend gửi PUT request tới /api/documents/{id} 
kèm thông tin mới. Backend cập nhật vào database.

Sau đó, nếu reload trang, dữ liệu vừa sửa sẽ vẫn lưu - chứng tỏ 
database hoạt động đúng."

─────────────────────────────────────────────────────────────────────────────

🔟 XÓA FILE VÀO THÙNG RÁC
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Click nút Xóa (Delete) trên file
  • File biến mất khỏi danh sách
  • Mở trang "Trash"
  • Thấy file đã xóa ở đó

🎤 LỜI NÓI:

"Khi user xóa file, hệ thống không xóa ngay lập tức.

Thay vào đó, hệ thống thực hiện 'Soft Delete' - tức là đánh dấu 
file là đã bị xóa, không phải xóa ngay từ đĩa.

Quá trình:
  1. Frontend gửi DELETE request
  2. Backend cập nhật cột is_deleted = TRUE (thay vì xóa record)
  3. File không hiển thị trong 'Tài liệu của tôi' nữa
  4. Nhưng file vẫn tồn tại trên đĩa

Mở trang Thùng rác, ta sẽ thấy file đó với 2 lựa chọn:
  • Khôi phục: đưa file về 'Tài liệu của tôi'
  • Xóa vĩnh viễn: thực sự xóa file"

─────────────────────────────────────────────────────────────────────────────

1️⃣1️⃣ TRANG 'XEM GẦN ĐÂY'
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Quay lại trang chủ
  • Xem một file (click vào file bất kỳ)
  • Vào trang "Xem gần đây"
  • Thấy file vừa xem ở đó

🎤 LỜI NÓI:

"Hệ thống có tính năng 'Xem gần đây' - tương tự như lịch sử xem trên 
YouTube hay Google.

Khi user xem file, frontend sẽ gọi API để ghi nhận thao tác này:
  • API thêm bản ghi vào bảng history
  • Ghi nhận: user_id, document_id, thời gian

Trang 'Xem gần đây' sẽ query các file mà user vừa xem, sắp xếp theo 
thời gian mới nhất trước.

Điều này giúp user nhanh chóng truy cập lại tài liệu đang làm việc."

─────────────────────────────────────────────────────────────────────────────

1️⃣2️⃣ TÍNH NĂNG YÊU THÍCH
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Quay lại trang chủ
  • Tìm file muốn yêu thích
  • Click nút ❤️ (heart icon)
  • Nút thay đổi màu (xanh/đỏ)
  • Vào trang "Yêu thích"
  • Thấy file đó ở đó

🎤 LỜI NÓI:

"Tiếp theo là tính năng Yêu thích - cho phép user đánh dấu những 
tài liệu họ hay sử dụng.

Khi user click nút ❤️:
  1. Frontend gửi POST /api/favorites
  2. Backend thêm bản ghi vào bảng FAVORITES
  3. Icon thay đổi màu để user biết đã yêu thích

Trang 'Yêu thích' sẽ query tất cả file mà user đã đánh dấu.

Điều này giúp user quản lý những tài liệu quan trọng một cách tập trung."

─────────────────────────────────────────────────────────────────────────────

1️⃣3️⃣ TÌM KIẾM THEO TAG
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Quay lại trang chủ
  • Sử dụng thanh tìm kiếm (Search bar)
  • Nhập tag hoặc keyword
  • Thấy kết quả tương ứng

🎤 LỜI NÓI:

"Hệ thống cung cấp tính năng tìm kiếm.

User có thể tìm theo:
  • Tên file
  • Tags (nhãn)

Frontend gửi GET /api/search?q=keyword

Backend thực hiện SQL query:
  SELECT * FROM documents 
  WHERE filename LIKE '%keyword%' 
  OR tags LIKE '%keyword%'

Kết quả trả về gần như instantly - giúp user nhanh chóng tìm được 
tài liệu cần."

─────────────────────────────────────────────────────────────────────────────

1️⃣4️⃣ TRANG CÀI ĐẶT
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Vào trang Settings
  • Thấy form: Tên hiển thị, Email (chỉ đọc), Mật khẩu
  • Chỉnh sửa tên
  • Click "Lưu" hoặc "Đổi mật khẩu"

🎤 LỜI NÓI:

"Trang Cài đặt cho phép user quản lý thông tin cá nhân.

User có thể:
  • Thay đổi tên hiển thị
  • Đổi mật khẩu
  • Email là thông tin định danh nên không cho phép thay đổi

Khi đổi mật khẩu:
  1. User nhập mật khẩu cũ (để xác thực)
  2. Nhập mật khẩu mới 2 lần (confirm)
  3. Backend hash mật khẩu mới
  4. Cập nhật vào database

Mật khẩu được lưu dưới dạng hash - ngay cả admin cũng không thể 
biết mật khẩu gốc của user."

─────────────────────────────────────────────────────────────────────────────

1️⃣5️⃣ ĐĂNG XUẤT
─────────────────────────────────────────────────────────────────────────────

🖱️ HÀNH ĐỘNG:
  • Click nút Logout
  • Trang quay lại Login page
  • JWT token bị xóa khỏi client

🎤 LỜI NÓI:

"Cuối cùng, user có thể đăng xuất bằng cách click nút Logout.

Quá trình đăng xuất:
  1. Frontend xóa JWT token khỏi localStorage
  2. Page chuyển hướng về Login page
  3. User không thể truy cập các chức năng đòi yêu cầu auth

Điều này đảm bảo bảo mật - nếu user xin mượn máy tính của bạn, 
sau khi đăng xuất, bạn không thể vô tài khoản của họ được."

═══════════════════════════════════════════════════════════════════════════════
KẾT LUẬN DEMO
═══════════════════════════════════════════════════════════════════════════════

🎤 LỜI NÓI:

"Vừa rồi là toàn bộ demo hệ thống CloudVault.

Qua demo này, chúng ta đã thấy:

✅ Hệ thống hoạt động ổn định với upload/download file

✅ JWT xác thực hoạt động - chỉ người dùng được phép truy cập dữ liệu 
   của mình

✅ Database lưu trữ chính xác - khi reload trang, dữ liệu vẫn được lưu

✅ Tính năng đơn giản nhưng đủ dùng: Favorites, Recently Viewed, Trash, 
   Search, Settings

✅ Giao diện tối giản nhưng sạch sẽ, dễ sử dụng

Hệ thống hoàn toàn tuân theo tinh thần của bài tập Lập trình mạng:
  • Sử dụng Socket TCP để truyền tệp
  • Chunking để xử lý file lớn
  • Client-Server architecture
  • Bảo mật JWT + bcrypt
  • Database lưu trữ dữ liệu toàn vẹn

Cảm ơn thầy và các bạn đã theo dõi phần thuyết trình và demo của nhóm mình."

═══════════════════════════════════════════════════════════════════════════════
KẾT THÚC
═══════════════════════════════════════════════════════════════════════════════
