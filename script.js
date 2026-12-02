const startBtn = document.getElementById('startBtn');
const particlesContainer = document.getElementById('particles');
const cursorLight = document.getElementById('cursorLight');
const title = document.getElementById('mainTitle');
const easterEgg = document.getElementById('easterEgg');
const cards = document.querySelectorAll('.float-card');
const magneticBtns = document.querySelectorAll('.magnetic');

// 1. Свет за мышкой (Факел)
window.addEventListener('mousemove', (e) => {
  cursorLight.style.left = e.clientX + 'px';
  cursorLight.style.top = e.clientY + 'px';
});

// 2. Магнитный эффект кнопок
magneticBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Кнопка тянется к курсору (максимум на 15px)
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    // Возвращается обратно
    btn.style.transform = 'translate(0, 0)';
  });
});

// 3. Пасхалка (Тройной клик по заголовку)
let clickCount = 0;
let clickTimer;
title.addEventListener('click', () => {
  clickCount++;
  if (clickCount === 3) {
    easterEgg.classList.add('active');
    setTimeout(() => easterEgg.classList.remove('active'), 1500);
    clickCount = 0;
  }
  clearTimeout(clickTimer);
  clickTimer = setTimeout(() => { clickCount = 0; }, 500);
});

// 4. Запуск перехода
startBtn.addEventListener('click', () => {
  document.body.classList.add('satanic-mode');
  createParticles();
});

// 5. Генерация частиц (кровь, мыши)
function createParticles() {
  const icons = ['🩸', '🦇', '✦', '✧']; 
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.innerText = icons[Math.floor(Math.random() * icons.length)];
    particle.style.fontSize = `${Math.random() * 20 + 10}px`;
    particle.style.left = Math.random() > 0.5 ? '-5%' : '105%';
    particle.style.top = `${Math.random() * 100}%`;
    
    const tx = (Math.random() - 0.5) * window.innerWidth * 1.5;
    const ty = (Math.random() - 0.5) * window.innerHeight * 1.5;
    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    particle.style.setProperty('--duration', `${Math.random() * 4 + 3}s`);
    
    particlesContainer.appendChild(particle);
  }
}

// 6. Перетаскивание карточек
cards.forEach(card => {
  let isDragging = false;
  let startX, startY, initialLeft, initialTop;

  card.addEventListener('mousedown', (e) => {
    isDragging = true;
    card.style.animation = 'none';
    card.style.zIndex = 100;
    startX = e.clientX;
    startY = e.clientY;
    const rect = card.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;
    card.style.left = initialLeft + 'px';
    card.style.top = initialTop + 'px';
    card.style.right = 'auto';
    card.style.bottom = 'auto';
    e.preventDefault(); 
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    card.style.left = `${initialLeft + dx}px`;
    card.style.top = `${initialTop + dy}px`;
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      card.style.animation = 'flyAround 15s infinite linear alternate';
    }
  });
});
