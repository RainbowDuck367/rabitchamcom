(() => {
  "use strict";

  const CFG = window.BIO_CONFIG || {};

  /* =========================================================
     1. Crisp Inline SVG Icon Library
     ========================================================= */
  const ICONS = {
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46H16.5V4.45c-.26-.04-1.17-.12-2.23-.12-2.2 0-3.71 1.35-3.71 3.82v2.35H8v3h2.56V21h2.94z"/></svg>`,
    discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.3 18.3 0 0 0-5.48 0 12.6 12.6 0 0 0-.62-1.25.07.07 0 0 0-.08-.04A19.74 19.74 0 0 0 3.68 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.06 0a.07.07 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.9a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.34 6.34 0 0 0-.86-.06A6.34 6.34 0 0 0 3.15 15.7a6.34 6.34 0 0 0 10.86 4.43v-7.53a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.81-.03z"/></svg>`,
    locket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    age: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    role: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 12 12 22 2 12 12 2"></polygon></svg>`,
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,
    game: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="4"></rect></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"></path></svg>`,
    sport: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="12 7 16.5 10.2 14.8 15.5 9.2 15.5 7.5 10.2 12 7"></polygon></svg>`,
    arrow: `<svg class="social-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,
  };

  /* =========================================================
     2. Toast Helper
     ========================================================= */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* =========================================================
     3. Hydrate DOM from BIO_CONFIG
     ========================================================= */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hydrateProfile() {
    document.title = `${CFG.displayName || "Bio"} • Bio`;
    document.getElementById("top-tag").textContent = CFG.topTag || "BIO";
    document.getElementById("display-name").textContent = CFG.displayName || "";
    document.getElementById("sub-name").textContent = CFG.subName || "";
    document.getElementById("status-badge-text").textContent = CFG.statusBadge || "Online";
    document.getElementById("splash-name").textContent = CFG.displayName || "";
    document.getElementById("splash-song").textContent = `♪ ${CFG.songTitle || "Merry Christmas"} (01:12)`;
    document.getElementById("np-track-name").textContent = CFG.songTitle || "Merry Christmas";
    document.getElementById("dock-song-title").textContent = CFG.songTitle || "Merry Christmas";

    // Render INFO
    const infoList = document.getElementById("info-list");
    infoList.innerHTML = (CFG.info || [])
      .map(
        (item) => `
      <div class="kv-row">
        <dt class="kv-key">${ICONS[item.icon] || ICONS.role}<span>${escapeHtml(item.label)}</span></dt>
        <dd class="kv-val">${escapeHtml(item.value)}</dd>
      </div>`
      )
      .join("");

    // Render HOBBIES
    const hobbiesList = document.getElementById("hobbies-list");
    hobbiesList.innerHTML = (CFG.hobbies || [])
      .map(
        (item) => `
      <div class="kv-row">
        <dt class="kv-key">${ICONS[item.icon] || ICONS.ai}<span>${escapeHtml(item.label)}</span></dt>
        <dd class="kv-val">${escapeHtml(item.value)}</dd>
      </div>`
      )
      .join("");

    // Render SOCIALS (Direct external links — no copy interception)
    const socialList = document.getElementById("social-list");
    socialList.innerHTML = (CFG.socials || [])
      .map((s, idx) => {
        const hasUrl = Boolean(s.url && s.url.trim() && s.url.trim() !== "#");
        const href = hasUrl ? escapeHtml(s.url.trim()) : "#";
        const target = hasUrl ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
        <a class="social-item" href="${href}" ${target} data-social-idx="${idx}">
          <span class="social-icon">${ICONS[s.icon] || ICONS.github}</span>
          <span class="social-meta">
            <span class="social-name">${escapeHtml(s.name)}</span>
            <span class="social-desc">${escapeHtml(s.desc || "")}</span>
          </span>
          ${ICONS.arrow}
        </a>`;
      })
      .join("");

    socialList.addEventListener("click", (e) => {
      const link = e.target.closest(".social-item");
      if (!link) return;
      const item = (CFG.socials || [])[Number(link.dataset.socialIdx)];
      if (!item) return;

      if (!item.url || !item.url.trim() || item.url.trim() === "#") {
        e.preventDefault();
        showToast(`Mở js/config.js để dán link ${item.name} của bro nhé!`);
      }
    });
  }

  /* =========================================================
     4. Real-Time Vietnam Clock (HH:MM:SS)
     ========================================================= */
  function startClock() {
    const clockEl = document.getElementById("live-clock");
    const fmt = new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => {
      clockEl.textContent = fmt.format(new Date());
    };
    tick();
    setInterval(tick, 1000);
  }

  /* =========================================================
     5. Audio Controller, Splash Unlock & Keyboard Shortcuts
     ========================================================= */
  const audio = document.getElementById("bg-music");
  const enterOverlay = document.getElementById("enter-overlay");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  const quickMuteBtn = document.getElementById("quick-mute-btn");
  const iconVolOn = document.getElementById("icon-vol-on");
  const iconVolOff = document.getElementById("icon-vol-off");
  const volumeSlider = document.getElementById("volume-slider");
  const progressBar = document.getElementById("progress-bar");
  const progressFill = document.getElementById("progress-fill");
  const dockTime = document.getElementById("dock-time");
  const topNowPlaying = document.getElementById("top-now-playing");

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function syncAudioUI() {
    const playing = !audio.paused && !audio.ended;
    document.body.classList.toggle("is-playing", playing);
    iconPlay.classList.toggle("hidden", playing);
    iconPause.classList.toggle("hidden", !playing);

    const muted = audio.muted || audio.volume === 0;
    iconVolOn.classList.toggle("hidden", muted);
    iconVolOff.classList.toggle("hidden", !muted);
  }

  function togglePlay() {
    if (audio.paused) {
      audio.play().catch(() => showToast("Bấm thêm lần nữa để phát nhạc nhé!"));
    } else {
      audio.pause();
    }
  }

  function setupAudio() {
    const initVol = typeof CFG.defaultVolume === "number" ? CFG.defaultVolume : 0.55;
    audio.volume = Math.min(1, Math.max(0, initVol));
    volumeSlider.value = String(audio.volume);

    audio.addEventListener("play", syncAudioUI);
    audio.addEventListener("pause", syncAudioUI);
    audio.addEventListener("volumechange", syncAudioUI);
    audio.addEventListener("loadedmetadata", () => {
      dockTime.textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(audio.duration)}`;
    });
    audio.addEventListener("timeupdate", () => {
      const dur = audio.duration || 0;
      const pct = dur > 0 ? (audio.currentTime / dur) * 100 : 0;
      progressFill.style.width = `${pct}%`;
      progressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
      dockTime.textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(dur)}`;
    });

    playPauseBtn.addEventListener("click", togglePlay);
    topNowPlaying.addEventListener("click", togglePlay);

    quickMuteBtn.addEventListener("click", () => {
      audio.muted = !audio.muted;
      syncAudioUI();
    });

    volumeSlider.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      audio.volume = val;
      if (val > 0 && audio.muted) audio.muted = false;
      syncAudioUI();
    });

    progressBar.addEventListener("click", (e) => {
      const rect = progressBar.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      if (audio.duration) {
        audio.currentTime = ratio * audio.duration;
      }
    });

    const enterSite = () => {
      if (enterOverlay.classList.contains("dismissed")) return;
      enterOverlay.classList.add("dismissed");
      document.body.classList.add("entered");
      audio.play().catch(() => {});
    };

    enterOverlay.addEventListener("click", enterSite);
    enterOverlay.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        enterSite();
      }
    });

    // Global shortcuts after entering
    window.addEventListener("keydown", (e) => {
      if (!document.body.classList.contains("entered")) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.key.toLowerCase() === "m") {
        audio.muted = !audio.muted;
        syncAudioUI();
        showToast(audio.muted ? "Đã tắt tiếng" : "Đã mở tiếng");
      }
    });
  }

  /* =========================================================
     6. Glass Transparency 3-Mode Switcher
     ========================================================= */
  function setupGlassSwitcher() {
    const btn = document.getElementById("toggle-glass-btn");
    const modes = [
      { id: "sheer", label: "Kính siêu trong suốt" },
      { id: "frosted", label: "Kính mờ cân bằng" },
      { id: "smoked", label: "Kính tối dịu dễ đọc" },
    ];
    const startMode = (CFG.effects && CFG.effects.glassMode) || "sheer";
    let idx = Math.max(0, modes.findIndex((m) => m.id === startMode));

    const applyMode = () => {
      document.body.setAttribute("data-glass", modes[idx].id);
      btn.classList.toggle("active", modes[idx].id === "sheer");
    };
    applyMode();

    btn.addEventListener("click", () => {
      idx = (idx + 1) % modes.length;
      applyMode();
      showToast(`Chế độ thẻ: ${modes[idx].label}`);
    });
  }

  /* =========================================================
     7. Smooth 3D Tilt + Dynamic Glass Glare & Background Parallax
     ========================================================= */
  function setup3DTiltAndParallax() {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;

    // A) Cinematic 4K Background Parallax
    if (!CFG.effects || CFG.effects.enableBgParallax !== false) {
      let bgTx = 0, bgTy = 0, bgCx = 0, bgCy = 0;
      let bgRaf = null;
      const root = document.documentElement;

      const updateBg = () => {
        bgCx += (bgTx - bgCx) * 0.06;
        bgCy += (bgTy - bgCy) * 0.06;
        root.style.setProperty("--bg-x", `${bgCx.toFixed(2)}px`);
        root.style.setProperty("--bg-y", `${bgCy.toFixed(2)}px`);
        if (Math.abs(bgTx - bgCx) > 0.05 || Math.abs(bgTy - bgCy) > 0.05) {
          bgRaf = requestAnimationFrame(updateBg);
        } else {
          bgRaf = null;
        }
      };

      window.addEventListener("pointermove", (e) => {
        const nx = (e.clientX / window.innerWidth) - 0.5;
        const ny = (e.clientY / window.innerHeight) - 0.5;
        bgTx = -nx * 18;
        bgTy = -ny * 12;
        if (!bgRaf) bgRaf = requestAnimationFrame(updateBg);
      }, { passive: true });
    }

    // B) 3D Glass Card Tilt
    if (CFG.effects && CFG.effects.enable3DTilt === false) return;
    const cards = document.querySelectorAll(".tilt-card");
    const maxDeg = 6.0;

    cards.forEach((card) => {
      let rafId = null;
      let targetX = 0, targetY = 0, curX = 0, curY = 0;
      let active = false;

      const animate = () => {
        curX += (targetX - curX) * 0.14;
        curY += (targetY - curY) * 0.14;
        card.style.transform = `perspective(950px) rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg) translateZ(0)`;
        if (active || Math.abs(targetX - curX) > 0.04 || Math.abs(targetY - curY) > 0.04) {
          rafId = requestAnimationFrame(animate);
        } else {
          card.style.transform = "";
          rafId = null;
        }
      };

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        targetY = (px - 0.5) * 2 * maxDeg;
        targetX = (0.5 - py) * 2 * maxDeg;

        card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);

        if (!active) {
          active = true;
          card.classList.add("is-tilting");
          if (!rafId) rafId = requestAnimationFrame(animate);
        }
      });

      card.addEventListener("pointerleave", () => {
        active = false;
        targetX = 0;
        targetY = 0;
        card.classList.remove("is-tilting");
        if (!rafId) rafId = requestAnimationFrame(animate);
      });
    });
  }

  /* =========================================================
     8. Canvas Domain Expansion Embers + Six-Eyes Cyan Sparks
     ========================================================= */
  function setupParticles() {
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas.getContext("2d");
    const toggleBtn = document.getElementById("toggle-particles-btn");
    const monoBtn = document.getElementById("toggle-mono-btn");

    let enabled = !(CFG.effects && CFG.effects.enableParticles === false);
    let monoBg = Boolean(CFG.effects && CFG.effects.monochromeBg);

    document.body.classList.toggle("particles-off", !enabled);
    toggleBtn.classList.toggle("active", enabled);
    document.body.classList.toggle("bg-mono", monoBg);
    monoBtn.classList.toggle("active", monoBg);

    let width = 0, height = 0;
    let particles = [];
    let rafId = null;

    function spawnParticle(randomY) {
      const isCyan = Math.random() < 0.30;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + Math.random() * 40,
        r: isCyan ? Math.random() * 1.9 + 0.7 : Math.random() * 2.2 + 0.8,
        vy: -(Math.random() * 0.72 + 0.22),
        vx: (Math.random() - 0.5) * 0.34,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.02 + 0.008,
        alpha: Math.random() * 0.58 + 0.24,
        flicker: Math.random() * Math.PI * 2,
        isCyan,
      };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 700 ? 32 : 64;
      particles = Array.from({ length: count }, () => spawnParticle(true));
    }

    function loop() {
      if (!enabled || document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.sway += p.swaySpeed;
        p.flicker += 0.05;
        p.x += p.vx + Math.sin(p.sway) * 0.32;
        p.y += p.vy;

        if (p.y < -14) {
          particles[i] = spawnParticle(false);
          continue;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;

        const a = Math.max(0.08, p.alpha * (0.75 + 0.25 * Math.sin(p.flicker)));
        let color;
        if (monoBg) {
          color = `rgba(255, 255, 255, ${a.toFixed(2)})`;
        } else if (p.isCyan) {
          color = `rgba(103, 232, 249, ${a.toFixed(2)})`;
        } else {
          color = `rgba(255, 148, 56, ${a.toFixed(2)})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
      rafId = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && enabled && !rafId) rafId = requestAnimationFrame(loop);
    });

    if (enabled) rafId = requestAnimationFrame(loop);

    toggleBtn.addEventListener("click", () => {
      enabled = !enabled;
      document.body.classList.toggle("particles-off", !enabled);
      toggleBtn.classList.toggle("active", enabled);
      if (enabled && !rafId) rafId = requestAnimationFrame(loop);
      showToast(enabled ? "Đã bật hiệu ứng tàn lửa & năng lượng ✨" : "Đã tắt hiệu ứng hạt");
    });

    monoBtn.addEventListener("click", () => {
      monoBg = !monoBg;
      document.body.classList.toggle("bg-mono", monoBg);
      monoBtn.classList.toggle("active", monoBg);
      showToast(monoBg ? "Chế độ nền Manga Đen trắng" : "Chế độ nền Màu 4K");
    });
  }

  /* =========================================================
     9. Lanyard Live Status (Instant HTTP Fetch + Real-Time WebSocket)
     ========================================================= */
  function setupLanyard() {
    const userId = (CFG.discordUserId || "").trim();
    if (!userId || !/^\d{17,20}$/.test(userId)) return;

    const dotEl = document.getElementById("presence-dot");
    const badgeTextEl = document.getElementById("status-badge-text");
    const npPrefixEl = document.getElementById("np-prefix");
    const npTrackEl = document.getElementById("np-track-name");

    function applyPresence(d) {
      if (!d) return;
      const st = d.discord_status || "offline";
      dotEl.className = `status-dot status-${st}`;
      dotEl.title = `Discord: ${st.toUpperCase()}`;

      if (d.listening_to_spotify && d.spotify) {
        npPrefixEl.textContent = "Spotify Live";
        npTrackEl.textContent = `${d.spotify.song} — ${d.spotify.artist}`;
      } else {
        npPrefixEl.textContent = "Now Playing";
        npTrackEl.textContent = CFG.songTitle || "Merry Christmas";
      }

      // Show playing game/app or custom status if active, otherwise keep default badge
      const gameAct = (d.activities || []).find((a) => a.type === 0);
      const customAct = (d.activities || []).find((a) => a.type === 4 && a.state);
      if (gameAct && gameAct.name) {
        badgeTextEl.textContent = `Playing ${gameAct.name}`;
      } else if (customAct && customAct.state) {
        badgeTextEl.textContent = customAct.state;
      } else {
        badgeTextEl.textContent = CFG.statusBadge || "Vibe coding";
      }
    }

    // 1. Instant REST snapshot so status appears immediately
    fetch(`https://api.lanyard.rest/v1/users/${userId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res && res.success && res.data) applyPresence(res.data);
      })
      .catch(() => {});

    // 2. Persistent WebSocket for zero-latency live updates
    let ws = null;
    let hbTimer = null;

    function connect() {
      try {
        ws = new WebSocket("wss://api.lanyard.rest/socket");
      } catch {
        return;
      }

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.op === 1) {
          ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
          clearInterval(hbTimer);
          hbTimer = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ op: 3 }));
            }
          }, msg.d.heartbeat_interval || 30000);
        } else if (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE") {
          applyPresence(msg.d);
        }
      };

      ws.onclose = () => {
        clearInterval(hbTimer);
        setTimeout(connect, 5000);
      };
    }

    connect();
  }

  /* =========================================================
     Boot Sequence
     ========================================================= */
  hydrateProfile();
  startClock();
  setupAudio();
  setupGlassSwitcher();
  setup3DTiltAndParallax();
  setupParticles();
  setupLanyard();
})();
