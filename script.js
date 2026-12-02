const box = document.getElementById('quoteBox');
const startBtn = document.getElementById('startBtn');

// --- 1. Логика кнопки "Начать изучение" ---
startBtn.addEventListener('click', () => {
  // Добавляем класс на body, который запускает все анимации в CSS
  document.body.classList.add('satanic-mode');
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

  // Применяем трансформацию только если бокс еще виден
  if (!document.body.classList.contains('satanic-mode')) {
    box.style.transform =
      `translate3d(${currentX}px, ${currentY + breatheY}px, 0) ` +
      `rotateZ(${breatheRot}deg)`;
  }

  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
