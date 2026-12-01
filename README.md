# Phòng ban AI 3D

Mô phỏng văn phòng 3D (Three.js) kết hợp quy trình làm việc AI theo từng vai trò: **CEO (Ollama Local) → Họp giao ban → Trưởng phòng YouTube → Chia việc từng nhân sự** (hỗ trợ cả **Ollama**, **Playwright Web Chat: Gemini & ChatGPT**, và **API Free Tier: OpenRouter, Groq, Gemini**).

## Cấu trúc thư mục

- `index.html` — Trang chạy chính của ứng dụng AI.
- `styles/`
  - `base.css` — Giao diện nền 3D (tách từ `main.html`).
  - `ai.css` — Giao diện khung giao việc, Hồ sơ AI, Cài đặt AI.
- `src/`
  - `office3d.js` — Toàn bộ cảnh 3D, nhân vật, đường đi, camera, bảng nhân sự.
  - `ai-config.js` — Quản lý cấu hình AI (`localStorage`), nạp `.env`, modal Cài đặt AI.
  - `ai-client.js` — Bộ gọi AI đa nguồn (`ollama`, `gemini_web`, `chatgpt_web`, `gemini`, `groq`, `openrouter`).
  - `ai-workflow.js` — Quy trình 4 bước `CEO → YouTube`.
- `bridge.mjs` — Server Playwright kết nối Chrome CDP (`http://127.0.0.1:3456`) để dùng Gemini Web & ChatGPT Web.
- `open-chrome.bat` — Script mở Chrome thường với cổng CDP `9222` và profile riêng `.chrome-cdp`.
- `main.html` — **File giao diện 3D thuần (không dùng để chạy AI)**. Khi có bản thiết kế giao diện 3D mới, cập nhật vào `main.html` rồi đồng bộ phần CSS/JS sang `styles/base.css`, `src/office3d.js` và `index.html`.

---

## Hướng dẫn cài đặt trên máy mới

### 1. Yêu cầu môi trường
- **Node.js** (v18+ trở lên, khuyến nghị v20+).
- **Google Chrome** (hoặc Microsoft Edge) nếu dùng chế độ Web Chat (`Gemini Web` / `ChatGPT Web`).
- **Ollama** nếu chạy CEO bằng model local (`qwen2.5:3b`).

### 2. Cài đặt thư viện
Mở terminal tại thư mục dự án và chạy:
```powershell
npm install
```

### 3. Cấu hình API & Local AI
1. Tạo file `.env` (nếu dùng API Free Tier), ví dụ:
   ```env
   OPEN_ROUTER_API="sk-or-v1-..."
   GEMINI_API="AIza..."
   GROQ_API="gsk_..."
   ```
2. Nếu dùng **Ollama Local** cho CEO:
   ```powershell
   ollama pull qwen2.5:3b
   ```
   *(Lưu ý: Nếu mở `index.html` trực tiếp qua `file://` và trình duyệt chặn CORS khi gọi `localhost:11434`, hãy đặt biến môi trường `OLLAMA_ORIGINS=*` trước khi khởi động Ollama.)*

### 4. Chạy dự án
1. **(Nếu dùng Gemini Web / ChatGPT Web)** Nhấp đúp chạy `open-chrome.bat` để mở cửa sổ Chrome CDP, đăng nhập sẵn tài khoản Google & ChatGPT trên cửa sổ đó.
2. **(Nếu dùng Gemini Web / ChatGPT Web)** Chạy cầu nối Playwright trong terminal:
   ```powershell
   node bridge.mjs
   ```
3. Mở file `index.html` trên trình duyệt.
4. Bấm **Cài đặt AI** → chọn **Nạp file `.env`** (nếu có) → kiểm tra phân công model từng nhân sự → **Lưu cài đặt**.
5. Nhập yêu cầu ở góc trên bên trái và bấm **Giao việc CEO → YouTube**.
