/* ==========================================
   A. INTI KONFIGURASI TANGGAL JADIAN
   ========================================== */
// Default: 2 Desember 2025. Jika ada di localStorage, gunakan yang tersimpan.
const DEFAULT_DATE = "2025-12-2";
let anniversaryDateString = localStorage.getItem("anniversaryDate") || DEFAULT_DATE;

// Sinkronkan input datepicker dengan nilai aktif
document.getElementById("anniversary-input").value = anniversaryDateString;

/* ==========================================
   B. PEMBUKAAN HALAMAN (INTRO OVERLAY)
   ========================================== */
const introOverlay = document.getElementById("intro-overlay");
const bgAudio = document.getElementById("bg-audio");
const vinylWrapper = document.getElementById("music-vinyl");

// Mulai animasi dan audio saat layar intro diketuk
introOverlay.addEventListener("click", () => {
  // Fade out overlay
  introOverlay.style.opacity = "0";
  introOverlay.style.visibility = "hidden";
  
  // Putar musik secara otomatis
  playAudio();
  
  // Aktifkan scroll di halaman utama
  document.body.style.overflowY = "auto";
  
  // Picu efek kemunculan elemen pertama
  triggerScrollAnimations();
});

// Cegah scroll di halaman utama selama intro overlay aktif
document.body.style.overflowY = "hidden";

/* ==========================================
   C. AUDIO PLAYER (BACKGROUND MUSIC)
   ========================================== */
let isPlaying = false;

function playAudio() {
  // Set volume to 50% to ensure audio is audible
  bgAudio.volume = 0.5;
  bgAudio.play().then(() => {
    isPlaying = true;
    vinylWrapper.classList.add("playing");
  }).catch(err => {
    console.log("Autoplay dicegah oleh browser. Menunggu klik manual.");
  });
}

function toggleAudio() {
  if (isPlaying) {
    bgAudio.pause();
    vinylWrapper.classList.remove("playing");
    isPlaying = false;
  } else {
    bgAudio.volume = 0.5;
    bgAudio.play();
    vinylWrapper.classList.add("playing");
    isPlaying = true;
  }
}

vinylWrapper.addEventListener("click", (e) => {
  e.stopPropagation(); // Mencegah terpicunya event lain
  toggleAudio();
});

/* ==========================================
   D. EFEK KELOPAK BUNGA GUGUR (CANVAS)
   ========================================== */
const canvas = document.getElementById("petals-canvas");
const ctx = canvas.getContext("2d");

let petals = [];
const maxPetals = 45;

// Menyesuaikan ukuran canvas ke layar penuh
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Model data kelopak bunga
class Petal {
  constructor() {
    this.reset();
    this.y = Math.random() * canvas.height; // Mulai menyebar di layar di awal
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = -20;
    this.size = Math.random() * 8 + 6;
    this.speedY = Math.random() * 1.5 + 0.8;
    this.speedX = Math.random() * 0.8 - 0.4;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = Math.random() * 0.02 - 0.01;
    this.opacity = Math.random() * 0.4 + 0.5;
    this.color = Math.random() > 0.5 ? '#FFB7C5' : '#FFEBEF';
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(this.y / 30) * 0.3; // Efek tertiup angin sepoi-sepoi
    this.angle += this.spin;

    if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.beginPath();
    
    // Menggambar bentuk kelopak oval melengkung di ujungnya
    ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    
    ctx.restore();
  }
}

// Inisialisasi daftar kelopak
for (let i = 0; i < maxPetals; i++) {
  petals.push(new Petal());
}

// Loop Animasi Canvas
function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  petals.forEach(petal => {
    petal.update();
    petal.draw();
  });
  requestAnimationFrame(animatePetals);
}
animatePetals();

/* ==========================================
   E. INTERAKSI BUKET BUNGA & PESAN
   ========================================== */
const flowers = document.querySelectorAll(".interactive-flower");
const indicator = document.getElementById("flower-indicator");
const messageEl = document.getElementById("flower-message");
const hintEl = document.getElementById("flower-hint");

// Pesan-pesan romantis berdasarkan id bunga
const flowerMessages = {
  rose: {
    name: "Pink Rose 🌸",
    color: "#E25B75",
    text: "Sejak pertama kali melihatmu, aku tahu ada sesuatu yang sangat istimewa dalam dirimu. Kehangatanmu meyakinkanku bahwa kamu adalah kebahagiaanku. Aku sangat mencintaimu."
  },
  tulip: {
    name: "Gold Tulip ✨",
    color: "#D4AF37",
    text: "Terima kasih telah mewarnai setiap sudut hidupku dengan kehangatan dan kebaikan hatimu. Seperti tulip emas, kehadiranmu sangat berharga dan menerangi duniaku."
  },
  daisy: {
    name: "White Daisy 🤍",
    color: "#8E7A6E",
    text: "Kesederhanaanmu dan ketulusan kasih sayangmu adalah hal yang paling aku kagumi setiap hari. Terima kasih karena selalu sabar dan ada di setiap langkah perjalananku."
  },
  lavender: {
    name: "Lavender 💜",
    color: "#8949B5",
    text: "Di dekatmu, aku merasa tenang seutuhnya. Semua kekhawatiran dan rasa lelah sirna begitu saja saat menatap mata indah dan melihat senyum manis milikmu."
  },
  peach: {
    name: "Peach Blossom 🍑",
    color: "#FF8B94",
    text: "Setiap kenangan kecil yang kita buat berdua adalah lukisan terindah dalam galeri hidupku. Semoga kita bisa terus mengukir cerita indah ini hingga hari tua nanti."
  }
};

let typingTimeout;

// Typewriter effect untuk teks pesan
function typeMessage(text) {
  clearTimeout(typingTimeout);
  messageEl.textContent = "";
  let i = 0;
  function type() {
    if (i < text.length) {
      messageEl.textContent += text.charAt(i);
      i++;
      typingTimeout = setTimeout(type, 35);
    }
  }
  type();
}

flowers.forEach(flower => {
  flower.addEventListener("click", (e) => {
    const id = flower.getAttribute("data-id");
    const data = flowerMessages[id];
    
    // Tandai bunga yang sedang aktif
    flowers.forEach(f => f.classList.remove("selected"));
    flower.classList.add("selected");

    // Perbarui kartu pesan
    indicator.textContent = data.name;
    indicator.style.backgroundColor = data.color + "1A"; // Transparan
    indicator.style.color = data.color;
    indicator.style.borderColor = data.color + "4D";

    typeMessage(data.text);
    
    // Sembunyikan instruksi petunjuk awal
    if (hintEl) {
      hintEl.style.display = "none";
    }

    // Jalankan ledakan partikel hati
    createHeartBurst(e.clientX, e.clientY);
  });
});

/* ==========================================
   F. LEDAKAN PARTIKEL HATI (HEART BURST)
   ========================================== */
function createHeartBurst(x, y) {
  const colors = ["#FFB7C5", "#FF8B94", "#E25B75", "#FFC93C", "#D6A3FB"];
  const symbols = ["❤️", "💖", "🌸", "💕", "✨"];
  
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.className = "heart-particle";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;

    // Atur arah lemparan partikel acak dengan CSS Variables
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 100 + 50;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity;

    heart.style.setProperty("--tx", `${tx}px`);
    heart.style.setProperty("--ty", `${ty}px`);
    heart.style.setProperty("--scale", Math.random() * 0.7 + 0.6);
    heart.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);

    document.body.appendChild(heart);

    // Hapus partikel setelah selesai animasi
    setTimeout(() => {
      heart.remove();
    }, 1000);
  }
}

/* ==========================================
   G. ANIMASI SURAT CINTA RAHASIA
   ========================================== */
const openBtn = document.getElementById("open-envelope-btn");
const envelopeWrapper = document.getElementById("envelope-wrapper");
const envelope = document.getElementById("love-envelope");
const closeBtn = document.getElementById("close-letter-btn");

openBtn.addEventListener("click", (e) => {
  // Sembunyikan tombol pembuka secara perlahan
  openBtn.style.display = "none";
  // Munculkan amplop
  envelopeWrapper.style.display = "block";
  
  // Ledakan partikel hati
  createHeartBurst(e.clientX, e.clientY);
  
  // Gulir halaman secara otomatis agar amplop terlihat jelas
  setTimeout(() => {
    envelopeWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
});

// Menangani pembukaan amplop
envelope.addEventListener("click", (e) => {
  if (!envelope.classList.contains("open")) {
    envelope.classList.add("open");
    createHeartBurst(e.clientX, e.clientY);
  }
});

// Menutup amplop dan melipat surat kembali masuk
closeBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // Mencegah amplop terbuka kembali
  envelope.classList.remove("open");
  
  // Kembalikan tombol luar setelah transisi penutupan selesai
  setTimeout(() => {
    envelopeWrapper.style.display = "none";
    openBtn.style.display = "flex";
    openBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 800);
});

/* ==========================================
   H. PENGHITUNG LAMA HUBUNGAN (COUNTDOWN)
   ========================================== */
const configToggleBtn = document.getElementById("config-toggle-btn");
const settingsPanel = document.getElementById("settings-panel");
const anniversaryInput = document.getElementById("anniversary-input");

// Toggle panel konfigurasi tanggal
configToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  settingsPanel.classList.toggle("open");
});

// Simpan perubahan tanggal ke local storage dan perbarui countdown
anniversaryInput.addEventListener("change", () => {
  anniversaryDateString = anniversaryInput.value;
  localStorage.setItem("anniversaryDate", anniversaryDateString);
  updateCountdown();
});

function updateCountdown() {
  const anniversary = new Date(anniversaryDateString);
  const now = new Date();
  
  // Selisih total milidetik
  let diffMs = now - anniversary;
  
  if (diffMs < 0) {
    // Jika tanggal yang diset berada di masa depan
    document.querySelectorAll(".countdown-value").forEach(el => el.textContent = "0");
    return;
  }

  // Perhitungan kasar untuk Tahun, Bulan, Hari, Jam, Menit, Detik
  let years = now.getFullYear() - anniversary.getFullYear();
  let months = now.getMonth() - anniversary.getMonth();
  let days = now.getDate() - anniversary.getDate();

  if (days < 0) {
    months -= 1;
    // Ambil jumlah hari di bulan sebelumnya
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Sisa waktu untuk jam, menit, detik
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const refDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const anniversTime = new Date(refDate.getFullYear(), refDate.getMonth(), refDate.getDate(), anniversary.getHours(), anniversary.getMinutes(), anniversary.getSeconds());
  
  let diffTime = now - anniversTime;
  if (diffTime < 0) {
    // Jika jam jadian belum terlewati pada hari ini
    diffTime += 24 * 60 * 60 * 1000;
  }

  const displayHours = Math.floor((diffMs % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const displayMinutes = Math.floor((diffMs % (60 * 60 * 1000)) / (60 * 1000));
  const displaySeconds = Math.floor((diffMs % (60 * 1000)) / 1000);

  document.getElementById("cd-years").textContent = years;
  document.getElementById("cd-months").textContent = months;
  document.getElementById("cd-days").textContent = days;
  document.getElementById("cd-hours").textContent = displayHours;
  document.getElementById("cd-minutes").textContent = displayMinutes;
  document.getElementById("cd-seconds").textContent = displaySeconds;
}

// Perbarui countdown setiap 1 detik
setInterval(updateCountdown, 1000);
updateCountdown();

/* ==========================================
   I. GALERI FOTO POLAROID & LIGHTBOX
   ========================================== */
const lightboxModal = document.getElementById("lightbox-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

function openLightbox(imagePath, captionText) {
  const placeholder = document.getElementById("lightbox-placeholder");

  if (imagePath) {
    lightboxImg.src = imagePath;
    lightboxImg.hidden = false;
    placeholder.hidden = true;
  } else {
    lightboxImg.removeAttribute("src");
    lightboxImg.hidden = true;
    placeholder.hidden = false;
  }

  lightboxCaption.textContent = captionText;
  lightboxModal.style.display = "flex";
  // Animasi transisi masuk
  setTimeout(() => {
    lightboxModal.style.opacity = "1";
  }, 10);
}

function closeLightbox() {
  lightboxModal.style.opacity = "0";
  setTimeout(() => {
    lightboxModal.style.display = "none";
  }, 500);
}

/* ==========================================
   J. SMOOTH SCROLL & ANIMASI KEMUNCULAN (FADE IN)
   ========================================== */
const fadeSections = document.querySelectorAll(".fade-in-section");

function triggerScrollAnimations() {
  fadeSections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 80;
    
    if (sectionTop < triggerPoint) {
      section.classList.add("is-visible");
    }
  });
}

window.addEventListener("scroll", triggerScrollAnimations);
// Jalankan satu kali di awal untuk mendeteksi elemen teratas
setTimeout(triggerScrollAnimations, 300);
