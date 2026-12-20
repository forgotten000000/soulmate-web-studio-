// Ganti dengan nomor WhatsApp kamu (gunakan awalan 62)
const NOMOR_WA = "6285668186255";

let currentPkgPrice = 150000;
let currentPkgName = "Paket Basic (Link Bio)";

const pkgBoxes = document.querySelectorAll('#pkg-options .option-box');
const addonChecks = document.querySelectorAll('.addon-check');
const summaryDetails = document.getElementById('summary-details');
const totalDisplay = document.getElementById('total-display');

function formatRupiah(angka) {
    return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function updateCalculator() {
    let total = currentPkgPrice;
    let html = `<div>• <strong>${currentPkgName}</strong> : ${formatRupiah(currentPkgPrice)}</div>`;

    addonChecks.forEach(chk => {
        if (chk.checked) {
            const price = parseInt(chk.dataset.price);
            const name = chk.dataset.name;
            total += price;
            html += `<div>• ${name} : +${formatRupiah(price)}</div>`;
        }
    });

    summaryDetails.innerHTML = html;
    totalDisplay.textContent = formatRupiah(total);
}

pkgBoxes.forEach(box => {
    box.addEventListener('click', () => {
        pkgBoxes.forEach(b => b.classList.remove('active'));
        box.classList.add('active');
        currentPkgPrice = parseInt(box.dataset.price);
        currentPkgName = box.dataset.name;
        updateCalculator();
    });
});

addonChecks.forEach(chk => {
    chk.addEventListener('change', updateCalculator);
});

function selectPackage(price, name) {
    pkgBoxes.forEach(b => {
        b.classList.remove('active');
        if (b.dataset.name === name) b.classList.add('active');
    });
    currentPkgPrice = price;
    currentPkgName = name;
    updateCalculator();
    document.getElementById('kalkulator').scrollIntoView({ behavior: 'smooth' });
}

function orderWhatsApp() {
    let total = currentPkgPrice;
    let addonsText = "";
    addonChecks.forEach(chk => {
        if (chk.checked) {
            total += parseInt(chk.dataset.price);
            addonsText += `%0A- ${chk.dataset.name}`;
        }
    });

    if (addonsText === "") addonsText = "%0A- Tidak ada";

    const pesan = `Halo *Soulmate Web Studio*, saya ingin memesan website:%0A%0A*Paket:* ${currentPkgName}%0A*Fitur Tambahan:*${addonsText}%0A*Total Estimasi:* ${formatRupiah(total)}%0A%0AMohon info langkah selanjutnya ya!`;
    window.open(`https://wa.me/6285668186255?text=${pesan}`, '_blank');
}

// Efek 3D Tilt pada Kartu Harga
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
        const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
});

// Animasi Partikel Latar Belakang
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.7;
        this.speedY = (Math.random() - 0.5) * 0.7;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = 'rgba(96, 165, 250, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const count = Math.min(70, Math.floor(window.innerWidth / 15));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 110) {
                ctx.strokeStyle = `rgba(96, 165, 250, ${0.15 - dist / 750})`;
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();
