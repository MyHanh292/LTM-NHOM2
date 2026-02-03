// File: frontend/web/js/myfiles.js

// Định nghĩa địa chỉ API Backend (từ app.py)
const API_URL = window.API_URL || "http://localhost:5000";

function formatDate(dateStr) {
    if (!dateStr) return 'N/A';
    try {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return 'N/A';
        return date.toLocaleDateString('vi-VN', { year: 'numeric', month: '2-digit', day: '2-digit' });
    } catch (e) {
        return 'N/A';
    }
}

// Chạy code khi trang đã tải xong
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. KIỂM TRA XÁC THỰC
    const token = localStorage.getItem("token");

    // 2. TẢI DỮ LIỆU (nếu không có token, backend sẽ trả về tài liệu public)
    loadUserFiles(token);

    // 3. GẮN SỰ KIỆN CHO MODAL
    addModalListeners(token);
});

async function loadUserFiles(token) { 
    const container = document.getElementById("file-list-container");
    const loadingText = document.getElementById("loading-text");

    try {
        // CHỈ tải tài liệu của user (user=true)
        const headers = {};
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const response = await fetch(`${API_URL}/api/documents?user=true`, { method: 'GET', headers });

        if (response.status === 401) {
            if (token) {
                localStorage.removeItem('token');
                loadingText.textContent = "Vui lòng đăng nhập để xem tài liệu của bạn.";
                return;
            }
        }

        const data = await response.json();

        if (response.ok) {
            loadingText.classList.add("hidden"); 
            renderFiles(data.documents, token);
        } else {
            loadingText.textContent = `Lỗi: ${data.message}`;
        }
    } catch (error) {
        console.error("Lỗi kết nối:", error);
        loadingText.textContent = "Lỗi kết nối máy chủ. Vui lòng thử lại.";
    }
}

function renderFiles(files, token) {
    const container = document.getElementById("file-list-container");
    container.innerHTML = ""; // Xóa sạch container

    if (!files || files.length === 0) {
        container.innerHTML = "<p>Bạn chưa tải lên tài liệu nào. Hãy thử tải lên một file!</p>";
        return;
    }

    files.forEach(file => {
        const fileCard = document.createElement("div");
        fileCard.className = "doc-card";
        fileCard.dataset.id = file.id;
        const tagsString = (file.tags || []).join(', ');

        const title = document.createElement('h3');
        title.textContent = file.filename || '';

        const desc = document.createElement('p');
        desc.className = 'desc';
        desc.innerHTML = file.description ? escapeHTML(file.description) : '<i>Chưa có mô tả</i>';

        const infoRow1 = document.createElement('div');
        infoRow1.className = 'info-row';
        infoRow1.innerHTML = `<strong>Trạng thái:</strong> <span class="status ${file.visibility}">${file.visibility === 'public' ? 'Công khai' : 'Riêng tư'}</span>`;

        const infoRow2 = document.createElement('div');
        infoRow2.className = 'info-row';
        infoRow2.innerHTML = `<strong>Tags:</strong> <span>${tagsString || '<i>Không có thẻ</i>'}</span>`;

        const infoRow3 = document.createElement('div');
        infoRow3.className = 'info-row';
        infoRow3.innerHTML = `<strong>Ngày tải:</strong> <span>${formatDate(file.created_at)}</span>`;

        const actions = document.createElement('div');
        actions.className = 'doc-card-actions';

        // CHỈ hiển thị Edit/Delete (MyFiles chỉ hiện tài liệu của user)
        const editBtn = document.createElement('button');
        editBtn.className = 'btn-action btn-edit';
        editBtn.type = 'button';
        editBtn.textContent = '✏️ Sửa';
        editBtn.dataset.id = file.id;
        editBtn.dataset.filename = file.filename || '';
        editBtn.dataset.description = file.description || '';
        editBtn.dataset.visibility = file.visibility || '';
        editBtn.dataset.tags = tagsString;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-action btn-delete';
        deleteBtn.type = 'button';
        deleteBtn.textContent = '🗑️ Xóa';
        deleteBtn.dataset.id = file.id;

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        fileCard.appendChild(title);
        fileCard.appendChild(desc);
        fileCard.appendChild(infoRow1);
        fileCard.appendChild(infoRow2);
        fileCard.appendChild(infoRow3);
        fileCard.appendChild(actions);

        container.appendChild(fileCard);
    });
 
    addCardButtonListeners(token);
}
 
function addCardButtonListeners(token) {
    const container = document.getElementById("file-list-container");
 
    if (container._hasDelegatedListener) return;

    container.addEventListener('click', async (e) => { 
        const editBtn = e.target.closest('.btn-edit');
        if (editBtn) {
            showEditModal(editBtn.dataset);
            return; 
        } 
        const deleteBtn = e.target.closest('.btn-delete');
        if (deleteBtn) {
            const fileId = deleteBtn.dataset.id;
            if (!fileId) return;
            
            if (confirm("Bạn có chắc chắn muốn chuyển file này vào thùng rác không?")) {
                try { 
                    await trashDocument(fileId); 
                    
                    alert("Đã chuyển vào thùng rác!"); 
                    loadUserFiles(localStorage.getItem('token')); 
                } catch (err) { 
                    console.error("Lỗi khi chuyển vào thùng rác:", err);
                }
            }
            return;  
        }
    });

    container._hasDelegatedListener = true;
}

function showEditModal(data) {
    // Điền dữ liệu từ file vào form trong modal
    document.getElementById("edit-id").value = data.id || '';
    document.getElementById("edit-filename").value = data.filename || '';
    document.getElementById("edit-description").value = data.description || '';
    document.getElementById("edit-visibility").value = data.visibility || 'private';
    document.getElementById("edit-tags").value = data.tags || '';

    // Hiển thị modal và cập nhật thuộc tính ARIA
    const overlay = document.getElementById("edit-modal-overlay");
    overlay.classList.remove("hidden");
    overlay.setAttribute('aria-hidden', 'false');

    // Focus vào textarea mô tả để người dùng có thể nhập ngay
    const desc = document.getElementById('edit-description');
    if (desc && typeof desc.focus === 'function') desc.focus();
}

// Hàm ẩn modal (đặt global để có thể dùng từ nhiều nơi)
function hideModal() {
    const overlay = document.getElementById("edit-modal-overlay");
    if (!overlay) return;
    overlay.classList.add("hidden");
    overlay.setAttribute('aria-hidden', 'true');
    // Blur active element to avoid keeping focus on removed controls
    try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
}

/**
 * Gắn sự kiện cho các nút trong Modal (Lưu, Hủy, Đóng)
 */
function addModalListeners(token) {
    const modalOverlay = document.getElementById("edit-modal-overlay");
    const closeModalBtn = document.getElementById("modal-close-btn");
    const cancelModalBtn = document.getElementById("modal-cancel-btn");
    const saveModalBtn = document.getElementById("modal-save-btn");

    // Gắn sự kiện sử dụng global hideModal
    closeModalBtn.addEventListener("click", hideModal);
    cancelModalBtn.addEventListener("click", hideModal);

    // Xử lý khi nhấn LƯU THAY ĐỔI
    saveModalBtn.addEventListener("click", async () => {
        // Lấy dữ liệu từ form
        const fileId = document.getElementById("edit-id").value;
        const description = document.getElementById("edit-description").value;
        const visibility = document.getElementById("edit-visibility").value;
        const tagsInput = document.getElementById("edit-tags").value;
        
        // Chuyển chuỗi tags thành mảng
        const tagsArray = tagsInput.split(',')
                                   .map(tag => tag.trim())
                                   .filter(tag => tag.length > 0);

        // Chuẩn bị dữ liệu gửi lên API (theo app.py)
        const updateData = {
            description: description,
            visibility: visibility,
            tags: tagsArray
        };

        try {
            const headers = { "Content-Type": "application/json" };
            if (token) headers['Authorization'] = `Bearer ${token}`;

            const response = await fetch(`${API_URL}/api/documents/${fileId}`, {
                method: "PUT",
                headers,
                body: JSON.stringify(updateData)
            });

            const data = await response.json();
            if (response.ok) {
                alert("Cập nhật thành công!");
                hideModal();
                loadUserFiles(token); // Tải lại danh sách file để thấy thay đổi
            } else {
                alert(`Lỗi: ${data.message}`);
            }
        } catch (error) {
            alert("Lỗi kết nối khi cập nhật.");
        }
    });
}

/**
 * Hàm bảo mật nhỏ: Chống XSS (Cross-site scripting)
 * Bằng cách thay thế ký tự < > để trình duyệt không hiểu là HTML
 */
function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/</g, "&lt;").replace(/>/g, "&gt;");
}