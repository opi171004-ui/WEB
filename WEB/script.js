// --- SETUP UTAMA ---
const textElement = document.getElementById('birthday-text');
const textToType = "Happy Birthday Janutt!";
const typingSpeed = 120;
let charIndex = 0;

// --- 1. ANIMASI TEKS MENGETIK ---
function type() {
    if (charIndex < textToType.length) {
        textElement.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        // Hapus kursor setelah selesai
        textElement.style.borderRight = 'none';
        // Jalankan efek-efek meriah secara berurutan
        setTimeout(startStreakEffect, 200);
        setTimeout(startConfetti, 500);
    }
}
type();

// --- 2. ANIMASI PARTIKEL LATAR BELAKANG ---
const particleCanvas = document.getElementById('particle-canvas');
const particleCtx = particleCanvas.getContext('2d');
particleCanvas.width = window.innerWidth;
particleCanvas.height = window.innerHeight;
let particlesArray = [];

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x; this.y = y; this.directionX = directionX; this.directionY = directionY; this.size = size; this.color = color;
    }
    draw() {
        particleCtx.beginPath();
        particleCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        particleCtx.fillStyle = this.color;
        particleCtx.fill();
    }
    update() {
        if (this.x > particleCanvas.width || this.x < 0) this.directionX = -this.directionX;
        if (this.y > particleCanvas.height || this.y < 0) this.directionY = -this.directionY;
        this.x += this.directionX; this.y += this.directionY;
        this.draw();
    }
}

function initParticles() {
    particlesArray = [];
    const numberOfParticles = (particleCanvas.height * particleCanvas.width) / 9000;
    // WARNA BARU: Partikel dengan nuansa pink dan putih
    const colors = ['rgba(255, 204, 230, 0.5)', 'rgba(255, 255, 255, 0.3)'];
    for (let i = 0; i < numberOfParticles; i++) {
        const size = (Math.random() * 2) + 0.5;
        const x = Math.random() * innerWidth;
        const y = Math.random() * innerHeight;
        const directionX = (Math.random() * .4) - .2;
        const directionY = (Math.random() * .4) - .2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function animateParticles() {
    requestAnimationFrame(animateParticles);
    particleCtx.clearRect(0, 0, innerWidth, innerHeight);
    for (const particle of particlesArray) {
        particle.update();
    }
}
initParticles();
animateParticles();

// --- 3. EFEK LEDAKAN GARIS CAHAYA ---
const streakCanvas = document.getElementById('streak-canvas');
const streakCtx = streakCanvas.getContext('2d');
streakCanvas.width = window.innerWidth;
streakCanvas.height = window.innerHeight;

function startStreakEffect() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    // WARNA BARU: Garis cahaya dengan warna pink
    const streakColor = 'rgba(221, 57, 139, 0.8)';
}

function animateSingleStreak(startX, startY, endX, endY, color, thickness) {
    let progress = 0;
    const duration = 400; // ms
    const animate = () => {
        // Membersihkan canvas streak hanya jika perlu (opsional, tergantung efek yg diinginkan)
        // streakCtx.clearRect(0, 0, streakCanvas.width, streakCanvas.height);
        progress += 16 / duration;
        if (progress > 1) progress = 1;

        const currentX = startX + (endX - startX) * progress;
        const currentY = startY + (endY - startY) * progress;

        streakCtx.beginPath();
        streakCtx.moveTo(startX, startY);
        streakCtx.lineTo(currentX, currentY);
        streakCtx.strokeStyle = color;
        streakCtx.lineWidth = thickness;
        streakCtx.stroke();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
             // Membersihkan canvas setelah animasi selesai agar tidak menumpuk
             setTimeout(() => streakCtx.clearRect(0, 0, streakCanvas.width, streakCanvas.height), 100);
        }
    };
    requestAnimationFrame(animate);
}

// --- 4. EFEK HUJAN KONFETI ---
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;
const confettiPieces = [];
const confettiColors = ['#fce18a', '#ff726d', '#b48ef0', '#f190b7', '#82e0aa', '#6dd5ed'];

class Confetti {
    constructor(x, y, radius, color, velocity) {
        this.x = x; this.y = y; this.radius = radius; this.color = color; this.velocity = velocity;
        this.opacity = 1; this.gravity = 0.05; this.friction = 0.99;
    }
    draw() {
        confettiCtx.save();
        confettiCtx.globalAlpha = this.opacity;
        confettiCtx.beginPath();
        confettiCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        confettiCtx.fillStyle = this.color;
        confettiCtx.fill();
        confettiCtx.restore();
    }
    update() {
        this.velocity.y += this.gravity;
        this.velocity.x *= this.friction;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.opacity -= 0.003;
        this.draw();
    }
}

function startConfetti() {
    const confettiBurst = setInterval(() => {
        // Membuat confetti lebih banyak di tengah
        const x = (Math.random() * (confettiCanvas.width / 2)) + (confettiCanvas.width / 4);
        const y = -20;
        for (let i = 0; i < 10; i++) {
            const radius = Math.random() * 4 + 2;
            const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            const velocity = { x: (Math.random() - 0.5) * 10, y: Math.random() * 3 + 1 };
            confettiPieces.push(new Confetti(x, y, radius, color, velocity));
        }
    }, 100);

    setTimeout(() => clearInterval(confettiBurst), 5000); // Hentikan pembuatan konfeti baru setelah 5 detik
    animateConfetti();
}

function animateConfetti() {
    requestAnimationFrame(animateConfetti);
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = confettiPieces.length - 1; i >= 0; i--) {
        const confetti = confettiPieces[i];
        confetti.update();
        if (confetti.opacity <= 0) {
            confettiPieces.splice(i, 1);
        }
    }
}

// --- FUNGSI UNTUK MENYESUAIKAN UKURAN JIKA JENDELA BROWSER BERUBAH ---
window.addEventListener('resize', () => {
    particleCanvas.width = innerWidth; particleCanvas.height = innerHeight;
    streakCanvas.width = innerWidth; streakCanvas.height = innerHeight;
    confettiCanvas.width = innerWidth; confettiCanvas.height = innerHeight;
    initParticles();
});