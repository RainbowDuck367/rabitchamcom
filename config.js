/**
 * ============================================================
 * CẤU HÌNH TRANG BIO v3 (4K ULTRA) — SỬA MỌI THỨ TẠI ĐÂY!
 * ============================================================
 */
window.BIO_CONFIG = {
  // 1. Thông tin cơ bản
  topTag: "rabitchamcom",
  displayName: "lehonganh99",
  subName: "honganh",
  statusBadge: "Vibe coding",

  // 2. Nhạc nền mặc định (Độ dài 01:12 — 3 đoạn hòa âm Lo-Fi Merry Christmas)
  // Mẹo: Thả file MP3 của bro vào assets/music.mp3 là web tự ưu tiên phát file đó!
  songTitle: "Merry Christmas",
  defaultVolume: 0.55,

  // 3. Đồng bộ Live Status Discord + Spotify thật qua Lanyard API
  // Đã gắn sẵn Discord User ID của bro! (Lưu ý: nhớ join server discord.gg/lanyard để Lanyard đọc trạng thái live)
  discordUserId: "1161906372091318342",

  // 4. Hiệu ứng & độ trong suốt mặc định
  effects: {
    glassMode: "sheer",      // "sheer" (siêu trong suốt) | "frosted" (kính mờ vừa) | "smoked" (tối dịu)
    enable3DTilt: true,
    enableParticles: true,
    enableBgParallax: true,
    monochromeBg: false,     // Đổi thành true nếu muốn mặc định đen trắng kiểu manga
  },

  // 5. Thẻ INFO
  info: [
    { icon: "age", label: "TUỔI", value: "16 tuổi" },
    { icon: "location", label: "VỊ TRÍ", value: "Đà Nẵng City, VN" },
    { icon: "role", label: "NGHỀ", value: "Student" },
  ],

  // 6. Thẻ SOCIAL (Gắn link Discord thẳng vào hồ sơ — không copy)
  socials: [
    {
      icon: "github",
      name: "GitHub",
      desc: "Kho lưu trữ & dự án",
      url: "https://github.com/RainbowDuck367",
    },
    {
      icon: "discord",
      name: "Discord",
      desc: "lehonganh99 • Mở hồ sơ trực tiếp",
      url: "https://discord.com/users/1161906372091318342",
    },
    {
      icon: "facebook",
      name: "Facebook",
      desc: "Kết nối với mình",
      url: "", // <-- Dán link Facebook của bro vào đây (VD: "https://facebook.com/ten.cua.bro")
    },
    // Bỏ dấu // nếu muốn bật thêm:
    // { icon: "instagram", name: "Instagram", desc: "Những khoảnh khắc nhỏ", url: "https://instagram.com/" },
    // { icon: "tiktok", name: "TikTok", desc: "Một chút ngẫu hứng", url: "https://tiktok.com/" },
    // { icon: "locket", name: "Locket", desc: "Nhật ký bằng hình ảnh", url: "https://locket.cam/" },
  ],

  // 7. Thẻ HOBBIES
  hobbies: [
    { icon: "music", label: "MUSIC", value: "Đưa Nhau Đi Trốn (Đen Vâu)" },
    { icon: "game", label: "GAME", value: "Zing Speed Mobile, Liên Quân Mobile, Free Fire Mobile" },
    { icon: "code", label: "CODE", value: "Vibe coding" },
    { icon: "ai", label: "AI", value: "Antigravity" },
    { icon: "sport", label: "SPORT", value: "Football" },
  ],
};
