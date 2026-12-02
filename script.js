const startBtn = document.getElementById('startBtn');
const particlesContainer = document.getElementById('particles');

// 1. Запуск перехода
startBtn.addEventListener('click', () => {
  document.body.classList.add('satanic-mode');
  createParticles();
});

// 2. Генерация частиц
function createParticles() {
  const icons = ['🩸', '🦇', '✦', '✧']; 
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.innerText = icons[Math.floor(Math.random() * icons.length)];
    particle.style.fontSize = `${Math.random() * 20 + 10}px`;
    // Появляются по краям
    particle.style.left = Math.random() > 0.5 ? '-5%' : '105%';
    particle.style.top = `${Math.random() * 100}%`;
    
    // Летят в случайную сторону
    const tx = (Math.random() - 0.5) * window.innerWidth * 1.5;
    const ty = (Math.random() - 0.5) * window.innerHeight * 1.5;
    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    particle.style.setProperty('--duration', `${Math.random() * 4 + 3}s`);
    
    particlesContainer.appendChild(particle);
  }
}

// 3. Перетаскивание (Drag & Drop)
const cards = document.querySelectorAll('.float-card');

cards.forEach(card => {
  let isDragging = false;
  let startX, startY, initialLeft, initialTop;

  card.addEventListener('mousedown', (e) => {
    isDragging = true;
    card.style.animation = 'none'; // Отключаем полет при захвате
    card.style.zIndex = 100;
    
    startX = e.clientX;
    startY = e.clientY;
    
    // Переводим в координаты для перетаскивания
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
      // Возвращаем полет, но уже с нового места
      card.style.animation = 'flyAround 15s infinite linear alternate';
    }
  });
});
