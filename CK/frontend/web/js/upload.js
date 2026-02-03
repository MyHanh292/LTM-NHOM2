// =============================================
// 🚀 UPLOAD LOGIC (Socket.IO TCP Bridge)
// =============================================

// ===== AUTH CHECK =====
window.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    if (!token) {
        alert("Vui lòng đăng nhập để tải lên tài liệu!");
        window.location.href = "login.html";
    }
});

// ===== DOM Elements =====
const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const browseFile = document.getElementById("browseFile");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const stopBtn = document.getElementById("stopBtn");

const progressBar = document.getElementById("progress");
const statusText = document.getElementById("statusText");

const visibilityEl = document.getElementById("visibility");
const tagsEl = document.getElementById("tags");
const descriptionEl = document.getElementById("description");

// ===== State Variables =====
let selectedFile = null;
let socket = null; 
let uploadState = {
    file: null,
    upload_id: null,
    offset: 0,
    chunk_size: 65536,
    isPaused: false,
    isStopped: false,
    isCompleted: false,
    metadataSaved: false,
};

// ===== LOAD PERSISTED STATE (Khôi phục upload bị ngắt) =====
function loadPersistedUploadState() {
    try {
        const persisted = sessionStorage.getItem("uploadState");
        if (persisted) {
            const state = JSON.parse(persisted);
            uploadState.upload_id = state.upload_id;
            uploadState.offset = state.offset;
            uploadState.chunk_size = state.chunk_size;
            uploadState.isPaused = state.isPaused;
            
            console.log("✅ Khôi phục upload từ lần trước:", state.upload_id);
            
            if (state.filename) {
                dropZone.innerHTML = `<p>📄 ${state.filename} (${(state.filesize / 1024 / 1024).toFixed(2)} MB) - Tiếp tục upload</p>`;
                setStatus(`Tiếp tục upload từ: ${(state.offset / 1024 / 1024).toFixed(2)} MB / ${(state.filesize / 1024 / 1024).toFixed(2)} MB`, "info");
                updateProgress(state.offset, state.filesize);
                startBtn.disabled = false;
                startBtn.textContent = "▶️ Tiếp tục";
                
                visibilityEl.value = state.visibility || "private";
                tagsEl.value = state.tags || "";
                descriptionEl.value = state.description || "";
            }
        }
    } catch (e) {
        console.warn("Không thể khôi phục upload state:", e);
    }
}

window.addEventListener("DOMContentLoaded", loadPersistedUploadState);

// ===== PERSIST STATE =====
function persistUploadState() {
    if (uploadState.file && uploadState.upload_id) {
        const state = {
            upload_id: uploadState.upload_id,
            filename: uploadState.file.name,
            filesize: uploadState.file.size,
            offset: uploadState.offset,
            chunk_size: uploadState.chunk_size,
            isPaused: uploadState.isPaused,
            visibility: visibilityEl.value,
            tags: tagsEl.value,
            description: descriptionEl.value
        };
        sessionStorage.setItem("uploadState", JSON.stringify(state));
    }
}

function clearPersistedUploadState() {
    sessionStorage.removeItem("uploadState");
}

// =============================================
// 🎨 UI & Drag/Drop Events
// =============================================
dropZone.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.classList.add("dragover"); });
dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragover"));
dropZone.addEventListener("drop", (e) => { e.preventDefault(); dropZone.classList.remove("dragover"); handleFileSelect(e.dataTransfer.files[0]); });
browseFile.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", (e) => handleFileSelect(e.target.files[0]));

function handleFileSelect(file) {
    if (!file) return;
    selectedFile = file;
    uploadState.upload_id = `${Date.now()}_${file.name}`;
    dropZone.innerHTML = `<p>📄 ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)</p>`;
    resetUI();
    startBtn.disabled = false;
    startBtn.textContent = "▶️ Bắt đầu";
}

// =============================================
// 🕹️ Control Button Events
// =============================================
startBtn.addEventListener("click", startUpload);
pauseBtn.addEventListener("click", () => {
    uploadState.isPaused = true;
    sendJsonMessage({ action: "pause", upload_id: uploadState.upload_id });
});
resumeBtn.addEventListener("click", () => {
    uploadState.isPaused = false;
    sendJsonMessage({ action: "resume", upload_id: uploadState.upload_id });
    sendChunk(); 
});
stopBtn.addEventListener("click", () => {
    uploadState.isStopped = true;
    if (socket) {
        sendJsonMessage({ action: "stop", upload_id: uploadState.upload_id });
        socket.disconnect(); 
    }
    resetUI();
    setStatus("⛔ Đã hủy upload. Vui lòng chọn file khác để tiếp tục.", "error");
    selectedFile = null;
    dropZone.innerHTML = `<div class="drop-content">
        <p class="drop-title">📎 Kéo tệp vào đây</p>
        <span class="drop-separator">hoặc</span>
        <button id="browseFile" class="btn-select-file">🖱️ Chọn tệp từ máy</button>
        <input type="file" id="fileInput" hidden>
    </div>`;
    fileInput.value = '';
});

// =============================================
// SOCKET.IO & UPLOAD LOGIC
// =============================================

async function startUpload() {
    // Sửa lỗi gọi hàm isLoggedIn chưa định nghĩa nếu không có file config.js
    const isLoggedIn = () => !!localStorage.getItem("token");
    if (!isLoggedIn()) { setStatus("Vui lòng đăng nhập để upload!", "error"); return; }
    
    if (uploadState.offset > 0 && uploadState.upload_id && selectedFile) {
        console.log("Tiếp tục upload:", uploadState.upload_id);
        startBtn.disabled = true;
        setStatus("Đang kết nối lại để tiếp tục...", "info");
        const serverUrl = window.API_URL || "http://localhost:5000";
        connectToSocketIO(serverUrl);
    } else {
        if (!selectedFile) { setStatus("Vui lòng chọn tệp!", "error"); return; }
        setStatus("Đang kết nối tới cầu nối...", "info");
        startBtn.disabled = true;
        uploadState.file = selectedFile;
        uploadState.offset = 0;
        uploadState.isPaused = false;
        uploadState.isStopped = false;
        uploadState.metadataSaved = false;
        const serverUrl = window.API_URL || "http://localhost:5000";
        connectToSocketIO(serverUrl);
    }
}

function connectToSocketIO(url) {
    socket = io(url);
    socket.on("connect", () => {
        setStatus("✅ Kết nối thành công. Đang gửi metadata...", "info");
        sendStartMessage();
    });
    socket.on("tcp_response", (data) => {
        handleSocketMessage(data);
    });
    socket.on("connect_error", (err) => {
        console.error("Lỗi Socket.IO:", err);
        setStatus("Lỗi kết nối máy chủ.", "error");
        resetUI();
    });
    socket.on("disconnect", () => {
        if (!uploadState.isStopped && !uploadState.isCompleted) {
            setStatus("Mất kết nối máy chủ. Vui lòng thử lại.", "error");
            resetUI();
        }
    });
}

function sendJsonMessage(obj) {
    if (socket && socket.connected) socket.emit('tcp_message', obj);
}

function sendBytes(chunk) {
    if (socket && socket.connected) socket.emit('tcp_message', chunk);
}

function sendStartMessage() {
    const token = localStorage.getItem("token"); 
    const tagsArray = tagsEl.value.split(',').map(t => t.trim()).filter(t => t);
    const message = {
        action: "start",
        upload_id: uploadState.upload_id,
        filename: uploadState.file.name,
        filesize: uploadState.file.size,
        chunk_size: uploadState.chunk_size,
        metadata: {
            token: token,
            description: descriptionEl.value,
            visibility: visibilityEl.value,
            tags: tagsArray
        }
    };
    sendJsonMessage(message);
}

function handleSocketMessage(data) {
    if (data.status !== "ok") {
        setStatus(`Lỗi từ server: ${data.reason}`, "error");
        resetUI();
        socket.disconnect();
        return;
    }

    if (data.offset !== undefined && uploadState.offset === 0) {
        uploadState.offset = data.offset;
        uploadState.chunk_size = data.chunk_size || uploadState.chunk_size;
        setStatus("Đang bắt đầu upload...", "info");
        pauseBtn.disabled = false;
        stopBtn.disabled = false;
        sendChunk(); 
    }
    else if (data.offset !== undefined) {
        updateProgress(data.offset, uploadState.file.size);
        uploadState.offset = data.offset;
        persistUploadState();

        if (data.offset < uploadState.file.size) {
            sendChunk();
        } else {
            // =============================================
            // PHẦN SỬA ĐIỀU HƯỚNG - GIỮ NGUYÊN HIỂN THỊ CỦA BẠN
            // =============================================
            uploadState.isCompleted = true;
            clearPersistedUploadState();
            
            const completeTime = new Date().toLocaleString('vi-VN', {
                year: 'numeric', month: '2-digit', day: '2-digit',
                hour: '2-digit', minute: '2-digit', second: '2-digit'
            });
            
            setStatus(`✅ Tải lên xong! Đang lưu thông tin...`, "success");
            document.getElementById("uploadTime").textContent = `⏰ ${completeTime}`;
            progressBar.style.width = "100%";
            resetUI();
            
            // Chờ một chút rồi mới điều hướng để tránh bị ghi đè dữ liệu (gây ra 2 file)
            setTimeout(() => {
                if (socket) socket.disconnect();
                window.location.href = "documents.html"; 
            }, 1500);
        }
    }
}

async function sendChunk() {
    if (uploadState.isPaused || uploadState.isStopped || !socket || !socket.connected) {
        if(uploadState.isPaused) {
            setStatus("⏸ Đã tạm dừng.", "info");
            pauseBtn.disabled = true;
            resumeBtn.disabled = false;
        }
        return; 
    }

    pauseBtn.disabled = false;
    resumeBtn.disabled = true;
    
    // Giữ nguyên hiển thị tiến trình của bạn
    const percent = ((uploadState.offset / uploadState.file.size) * 100).toFixed(0);
    const now = new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setStatus(`Đang tải... ${percent}% | ${now}`, "info");

    const start = uploadState.offset;
    const end = Math.min(start + uploadState.chunk_size, uploadState.file.size);
    const chunk = uploadState.file.slice(start, end);

    sendJsonMessage({ action: "chunk", upload_id: uploadState.upload_id, offset: start, length: chunk.size });
    await new Promise(resolve => setTimeout(resolve, 100));
    sendBytes(chunk);
}

function updateProgress(loaded, total) {
    const percent = total > 0 ? (loaded / total) * 100 : 0;
    progressBar.style.width = percent + "%";
}

function setStatus(message, type = "info") {
    statusText.textContent = message;
    statusText.className = `status-text ${type}`;
    if (type === "success") {
        const now = new Date();
        const time = now.toLocaleString('vi-VN', {
            year: 'numeric', month: '2-digit', day: '2-digit',
            hour: '2-digit', minute: '2-digit', second: '2-digit'
        });
        document.getElementById("uploadTime").textContent = `⏰ Tải lên lúc: ${time}`;
    }
}

function resetUI() {
    startBtn.disabled = !selectedFile;
    pauseBtn.disabled = true;
    resumeBtn.disabled = true;
    stopBtn.disabled = true;
}