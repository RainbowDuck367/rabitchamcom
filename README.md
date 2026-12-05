# lehonganh99 — Ultra-Transparent 4K Bento Bio v3 (GitHub Pages)

Phiên bản hoàn thiện toàn diện **v3 (4K Ultra HD)** với giao diện kính siêu trong suốt, đồng bộ Discord User ID thật `1161906372091318342`, nhạc nền Lo-Fi Merry Christmas dài **01:12** và ảnh nền 4K UHD `3840×2160`.

## Những nâng cấp mới ở bản v3
- **Các thẻ Bento siêu trong suốt:** Hạ nền kính xuống mức xuyên thấu (`blur(5px)` + gradient cực mỏng + viền kính sáng + bóng chữ 2 lớp) giúp đôi mắt xanh và tàn lửa hiện rõ sau thẻ. Kèm sẵn nút đổi **3 mức độ trong suốt** ngay trên thanh công cụ bên dưới.
- **Discord User ID `1161906372091318342` gắn thẳng:**
  - Nút Discord trên thẻ **SOCIAL** mở trực tiếp link `https://discord.com/users/1161906372091318342` (không copy).
  - Tự động nối **Lanyard API** (REST + WebSocket) cập nhật chấm Online/Idle/DND, game đang chơi và bài Spotify đang nghe theo thời gian thực. *(Lưu ý: cần tham gia server `discord.gg/lanyard` 1 lần để Lanyard có quyền đọc trạng thái live của tài khoản).*
- **Nhạc nền dài 01:12 (72 giây):** Hòa âm Lo-Fi 3 đoạn (*We Wish You a Merry Christmas* — Intro hộp nhạc → Nhịp Lo-Fi Bass & Waltz → Cao trào chuông cao) lặp mượt không nhàm chán.
- **Ảnh nền 4K Ultra HD (`3840×2160`) & Avatar (`2048×2048`):** Đã khử nhiễu, tăng sắc nét, tạo ánh sáng bloom điện ảnh.
- **Phím tắt tiện ích:** Bấm `Space` để Phát/Tạm dừng nhạc, bấm `M` để Tắt/Mở tiếng.

## Cách đưa lên GitHub Pages (`https://rainbowduck367.github.io`)
1. Giải nén file `lehonganh99-github-bio-v3-4k.zip`.
2. Kéo thả toàn bộ các file/thư mục bên trong (`index.html`, `css/`, `js/`, `assets/`, `README.md`) lên thư mục gốc của repo **`RainbowDuck367.github.io`** (Public).
3. Vào **Settings → Pages → Branch: `main` / `(root)` → Save**.

## Đổi nhanh link Facebook hoặc file MP3 riêng
- Mở **`js/config.js`** → dán link Facebook vào mục `socials`.
- Muốn đổi sang bài nhạc MP3 khác: chép file vào `assets/music.mp3` (web tự ưu tiên phát `music.mp3` trước `music.wav`).
