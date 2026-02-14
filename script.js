// Canvas setup
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size with high DPI support
function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.scale(dpr, dpr);

    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';

    drawHeart();
}

// Initial setup
let k = 0.21;
const slider = document.getElementById('kSlider');
const kValueDisplay = document.getElementById('kValue');
const gaugeText = document.getElementById('gaugeText');
const gaugeFill = document.getElementById('gaugeFill');

// Heart curve equation
function heartEquation(x, k) {
    const xPow = Math.pow(Math.abs(x), 2 / 3);
    const sqrtPart = Math.sqrt(Math.max(0, 3 - x * x));
    return xPow + 0.9 * Math.sin(k * x) * sqrtPart;
}

// Draw coordinate system and heart
function drawHeart() {
    const width = canvas.getBoundingClientRect().width;
    const height = canvas.getBoundingClientRect().height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Set up coordinate transformation
    const scale = Math.min(width, height) / 6;
    const centerX = width / 2;
    const centerY = height / 2;

    // Draw axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1;

    // X-axis
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    // Y-axis
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // Draw axis labels
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.font = '14px "Segoe UI"';
    ctx.textAlign = 'center';

    // X-axis numbers
    for (let i = -2; i <= 2; i++) {
        if (i === 0) continue;
        const x = centerX + i * scale;
        ctx.fillText(i.toString(), x, centerY + 20);

        // Tick marks
        ctx.beginPath();
        ctx.moveTo(x, centerY - 5);
        ctx.lineTo(x, centerY + 5);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.stroke();
    }

    // Y-axis numbers
    ctx.textAlign = 'right';
    for (let i = -1; i <= 2; i++) {
        if (i === 0) continue;
        const y = centerY - i * scale;
        ctx.fillText(i.toString(), centerX - 10, y + 5);

        // Tick marks
        ctx.beginPath();
        ctx.moveTo(centerX - 5, y);
        ctx.lineTo(centerX + 5, y);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.stroke();
    }

    // Draw the heart curve
    ctx.strokeStyle = '#ff6b9d';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#ff1744';
    ctx.shadowBlur = 10;

    // Draw positive x side
    ctx.beginPath();
    let firstPoint = true;
    for (let x = -2.5; x <= 2.5; x += 0.01) {
        const y = heartEquation(x, k);
        if (!isNaN(y) && isFinite(y)) {
            const canvasX = centerX + x * scale;
            const canvasY = centerY - y * scale;

            if (firstPoint) {
                ctx.moveTo(canvasX, canvasY);
                firstPoint = false;
            } else {
                ctx.lineTo(canvasX, canvasY);
            }
        }
    }
    ctx.stroke();

    // Draw negative y side (mirror)
    ctx.beginPath();
    firstPoint = true;
    for (let x = -2.5; x <= 2.5; x += 0.01) {
        const y = -heartEquation(x, k);
        if (!isNaN(y) && isFinite(y)) {
            const canvasX = centerX + x * scale;
            const canvasY = centerY - y * scale;

            if (firstPoint) {
                ctx.moveTo(canvasX, canvasY);
                firstPoint = false;
            } else {
                ctx.lineTo(canvasX, canvasY);
            }
        }
    }
    ctx.stroke();

    // Reset shadow
    ctx.shadowBlur = 0;
}

// Update gauge visualization
function updateGauge(value) {
    const percentage = value / 500;
    const dashOffset = 251.2 * (1 - percentage);
    gaugeFill.style.strokeDashoffset = dashOffset;
    gaugeText.textContent = value.toFixed(2);
}

// Handle slider input
slider.addEventListener('input', (e) => {
    k = parseFloat(e.target.value);
    kValueDisplay.textContent = k.toFixed(2);
    updateGauge(k);
    drawHeart();
});

// Handle window resize
window.addEventListener('resize', () => {
    resizeCanvas();
});

// Initialize
resizeCanvas();
updateGauge(k);

// Add some particle effects for extra flair
class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.getBoundingClientRect().width ||
            this.y < 0 || this.y > canvas.getBoundingClientRect().height) {
            this.reset();
        }
    }

    draw() {
        ctx.fillStyle = `rgba(255, 107, 157, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Create particles
const particles = [];
for (let i = 0; i < 30; i++) {
    particles.push(new Particle());
}

// Animation loop
function animate() {
    const width = canvas.getBoundingClientRect().width;
    const height = canvas.getBoundingClientRect().height;

    // Redraw everything
    drawHeart();

    // Draw particles
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animate);
}

// Start animation
animate();
