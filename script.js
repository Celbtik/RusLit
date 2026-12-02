const box = document.getElementById('quoteBox');
const startBtn = document.getElementById('startBtn');
const particlesContainer = document.getElementById('particles');

// --- 1. Логика кнопки "Начать изучение" ---
startBtn.addEventListener('click', () => {
  // Запускаем эффект скомкивания
  document.body.classList.add('satanic-mode');
  
  // Создаем кровавые частицы
  createParticles();
});

// --- 2. Параллакс для главного бокса (работает до клика) ---
let targetX = 0, targetY = 0;
let currentX = 0, currentY = 0;

window.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  targetX = ((e.clientX - cx) / cx) * 12;
  targetY = ((e.clientY - cy) / cy) * 12;
});

function animate(t) {
  const breatheY = Math.sin(t / 1200) * 6;
  const breatheRot = Math.sin(t / 1800) * 0.4;

  currentX += (targetX - currentX) * 0.06;
  currentY += (targetY - currentY) * 0.06;

  if (!document.body.classList.contains('satanic-mode')) {
    box.style.transform =
      `translate3d(${currentX}px, ${currentY + breatheY}px, 0) ` +
      `rotateZ(${breatheRot}deg)`;
  }

  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

// --- 3. Генерация эффектов (Кровь и Летучие мыши) ---
function createParticles() {
  // Символы для частиц (капли крови и мыши 🦇)
  const icons = ['🩸', '🦇', '✦', '✧']; 

  for (let i = 0; i < 25; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Случайный символ
    particle.innerText = icons[Math.floor(Math.random() * icons.length)];
    
    // Случайный размер
    const size = Math.random() * 20 + 10;
    particle.style.fontSize = `${size}px`;
    
    // Начальная позиция (по краям экрана)
    particle.style.left = Math.random() > 0.5 ? '-5%' : '105%';
    particle.style.top = `${Math.random() * 100}%`;
    
    // Случайная скорость и направление полета
    const tx = (Math.random() - 0.5) * window.innerWidth * 1.5;
    const ty = (Math.random() - 0.5) * window.innerHeight * 1.5;
    const duration = Math.random() * 5 + 4; // от 4 до 9 секунд

    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    particle.style.setProperty('--duration', `${duration}s`);
    
    // Задержка перед стартом
    particle.style.animationDelay = `${Math.random() * 2}s`;

    particlesContainer.appendChild(particle);
  }
}
