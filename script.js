document.addEventListener("DOMContentLoaded", () => {
  const floatingBg = document.getElementById("floatingBg");
  const openGiftBtn = document.getElementById("openGiftBtn");
  const heroPage = document.getElementById("heroPage");
  const wonderlandMain = document.getElementById("wonderlandMain");
  const heroTypeText = document.getElementById("heroTypeText");

  const bgMusic = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");

  let activeTimer = null;
  function typeSlowly(element, fullText, speed = 32) {
    if (activeTimer) clearInterval(activeTimer);
    element.textContent = "";
    let idx = 0;
    activeTimer = setInterval(() => {
      element.textContent += fullText.charAt(idx);
      idx += 1;
      if (idx >= fullText.length) {
        clearInterval(activeTimer);
        activeTimer = null;
      }
    }, speed);
  }

  typeSlowly(
    heroTypeText,
    "Hai Riska... di tengah hari yang padat dan bikin capek, kado kecil ini hadir buat nyemangatin kamu. Tekan tombol di bawah ya 💖",
    32
  );

  const bgIcons = ["💖", "🌸", "✨", "🎀", "💕"];
  for (let i = 0; i < 14; i++) {
    const span = document.createElement("span");
    span.className = "ambient-item";
    span.textContent = bgIcons[i % bgIcons.length];
    span.style.left = `${Math.random() * 96}%`;
    span.style.fontSize = `${14 + Math.random() * 14}px`;
    span.style.animationDuration = `${10 + Math.random() * 8}s`;
    span.style.animationDelay = `${Math.random() * 6}s`;
    floatingBg.appendChild(span);
  }

  function syncMusicButton() {
    if (bgMusic.paused) {
      musicBtn.textContent = "▶️ Lanjut · Count on Me";
      musicBtn.classList.remove("playing");
    } else {
      musicBtn.textContent = "⏹ Stop · Count on Me";
      musicBtn.classList.add("playing");
    }
  }

  musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
      bgMusic.play().then(syncMusicButton).catch(() => syncMusicButton());
    } else {
      bgMusic.pause();
      syncMusicButton();
    }
  });

  bgMusic.addEventListener("play", syncMusicButton);
  bgMusic.addEventListener("pause", syncMusicButton);

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (wonderlandMain.classList.contains("hidden")) {
        heroPage.classList.add("hidden");
        wonderlandMain.classList.remove("hidden");
      }
      const target = document.getElementById(btn.dataset.jump);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  const emotQuoteOutput = document.getElementById("emotQuoteOutput");
  openGiftBtn.addEventListener("click", () => {
    heroPage.classList.add("hidden");
    wonderlandMain.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    bgMusic.play().then(syncMusicButton).catch(() => syncMusicButton());
    typeSlowly(
      emotQuoteOutput,
      "Riska, pilih salah satu emot di atas ya... setiap kali kamu capek, ada kata perjuangan yang siap nemenin kamu.",
      30
    );
  });

  const emotQuotes = {
    tired:
      "Lagi capek banget ya, Riska? Tarik napas pelan ya... capekmu itu bukti kamu sudah berjuang sejauh ini, dan kamu berhak istirahat sebentar.",
    overwhelmed:
      "Pas semuanya kerasa numpuk barengan, Riska nggak harus nyelesaiin semuanya dalam satu detik. Satu langkah kecil dulu aja hari ini, pelan ya.",
    sleepy:
      "Mata udah berat dan badan rasanya mau roboh ya, Riska? Terima kasih udah bertahan sampai detik ini. Jangan lupa rebahin diri dan jaga kesehatanmu.",
    doubt:
      "Sempat ngerasa ragu sama jalanmu sendiri ya, Riska? Padahal langkah kecil yang kamu jaga tiap hari itu udah bikin kamu jauh lebih kuat dari kemarin.",
    hopeful:
      "Di hari terberat sekalipun, Riska, cahaya kecilmu nggak pernah benar benar padam. Hari ini mungkin berat, tapi besok selalu punya peluang baru buatmu."
  };

  document.querySelectorAll(".emot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".emot-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      typeSlowly(emotQuoteOutput, emotQuotes[btn.dataset.emot] || "", 28);
    });
  });

  const blowCandleBtn = document.getElementById("blowCandleBtn");
  const candlesBar = document.getElementById("candlesBar");
  const sayHiBox = document.getElementById("sayHiBox");
  const sayHiBtn = document.getElementById("sayHiBtn");

  blowCandleBtn.addEventListener("click", () => {
    candlesBar.classList.add("blown");
    blowCandleBtn.textContent = "✨ Lilin Sudah Ditiup, Riska!";
    sayHiBox.classList.remove("hidden");
  });

  sayHiBtn.addEventListener("click", () => {
    const photoSec = document.getElementById("photoSection");
    if (photoSec) photoSec.scrollIntoView({ behavior: "smooth" });
  });

  const photoPopupModal = document.getElementById("photoPopupModal");
  const closePhotoPopupBtn = document.getElementById("closePhotoPopupBtn");
  const popupPhotoTitle = document.getElementById("popupPhotoTitle");
  const popupPhotoImg = document.getElementById("popupPhotoImg");
  const popupPhotoQuote = document.getElementById("popupPhotoQuote");

  document.querySelectorAll(".cover-card").forEach((card) => {
    card.addEventListener("click", () => {
      popupPhotoTitle.textContent = card.dataset.title;
      popupPhotoImg.src = card.dataset.photo;
      popupPhotoQuote.textContent = card.dataset.quote;
      photoPopupModal.classList.remove("hidden");
    });
  });

  closePhotoPopupBtn.addEventListener("click", () => photoPopupModal.classList.add("hidden"));
  photoPopupModal.addEventListener("click", (e) => {
    if (e.target === photoPopupModal) photoPopupModal.classList.add("hidden");
  });

  const dailyQuotes = [
    "Riska, kadang yang paling bikin kita terharu bukan tepuk tangan orang lain, tapi saat kita sadar kita tetap bertahan meski hari terasa berat.",
    "Selamat ulang tahun, Riska. Semoga setiap air mata lelahmu berubah jadi senyum lega, dan setiap usahamu menemukan tempat terbaiknya.",
    "Kamu nggak harus selalu sempurna setiap hari, Riska. Cukup tetap jujur sama hati sendiri dan terus jalan pelan ya.",
    "Di hari saat semangatmu turun, ingat bahwa banyak doa baik yang diam diam nyebut namamu, Riska.",
    "Semoga hidup selalu memperlakukan Riska dengan lembut, melancarkan rezekimu, dan mempertemukanmu dengan hal yang bikin hati hangat."
  ];

  let dailyIdx = 0;
  const dailyQuoteOutput = document.getElementById("dailyQuoteOutput");
  const prevDailyQuoteBtn = document.getElementById("prevDailyQuoteBtn");
  const nextDailyQuoteBtn = document.getElementById("nextDailyQuoteBtn");

  typeSlowly(dailyQuoteOutput, dailyQuotes[0], 30);

  nextDailyQuoteBtn.addEventListener("click", () => {
    dailyIdx = (dailyIdx + 1) % dailyQuotes.length;
    typeSlowly(dailyQuoteOutput, dailyQuotes[dailyIdx], 28);
  });

  prevDailyQuoteBtn.addEventListener("click", () => {
    dailyIdx = (dailyIdx - 1 + dailyQuotes.length) % dailyQuotes.length;
    typeSlowly(dailyQuoteOutput, dailyQuotes[dailyIdx], 28);
  });

  syncMusicButton();
});