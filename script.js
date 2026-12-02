const startBtn = document.getElementById('startBtn');
const particlesContainer = document.getElementById('particles');
const cursorLight = document.getElementById('cursorLight');
const title = document.getElementById('mainTitle');
const easterEgg = document.getElementById('easterEgg');
const cards = document.querySelectorAll('.float-card');
const magneticBtns = document.querySelectorAll('.magnetic');
const moon = document.querySelector('.moon');
const bloodFog = document.querySelector('.blood-fog');
const quoteBox = document.querySelector('.quote-box');
const fireCard = document.querySelector('.card-fire');

// 1. Плавный свет за мышкой (Факел с инерцией) + 3D-параллакс фона и цитаты
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let lightX = mouseX;
let lightY = mouseY;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (window.innerWidth > 900) {
    const normX = (mouseX / window.innerWidth - 0.5) * 2;
    const normY = (mouseY / window.innerHeight - 0.5) * 2;

    if (moon) {
      moon.style.transform = `translate(${-normX * 22}px, ${-normY * 22}px)`;
    }
    if (bloodFog) {
      bloodFog.style.transform = `translate(${normX * 35}px, ${normY * 35}px) scale(1.05)`;
    }
    if (quoteBox && !document.body.classList.contains('satanic-mode')) {
      quoteBox.style.transform = `perspective(1000px) rotateX(${-normY * 4}deg) rotateY(${normX * 4}deg)`;
    }
  }
});

function animateCursorLight() {
  if (cursorLight) {
    lightX += (mouseX - lightX) * 0.15;
    lightY += (mouseY - lightY) * 0.15;
    cursorLight.style.left = `${lightX}px`;
    cursorLight.style.top = `${lightY}px`;
  }
  requestAnimationFrame(animateCursorLight);
}
animateCursorLight();

// 2. Магнитный эффект кнопок
magneticBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 900) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0, 0)';
  });
});

// 3. Пасхалка (Тройной клик по заголовку + микро-тряска экрана)
let clickCount = 0;
let clickTimer;
if (title && easterEgg) {
  title.addEventListener('click', () => {
    clickCount++;
    if (clickCount === 3) {
      easterEgg.classList.add('active');
      document.body.animate([
        { transform: 'translate(0, 0)' },
        { transform: 'translate(-6px, 4px)' },
        { transform: 'translate(6px, -4px)' },
        { transform: 'translate(-4px, -2px)' },
        { transform: 'translate(0, 0)' }
      ], { duration: 350 });

      setTimeout(() => easterEgg.classList.remove('active'), 1600);
      clickCount = 0;
    }
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => { clickCount = 0; }, 500);
  });
}

// 4. Запуск дьявольского перехода
if (startBtn) {
  startBtn.addEventListener('click', () => {
    document.body.classList.add('satanic-mode');
    createParticles();
  });
}

// 5. Генерация стильных светящихся углей и золотых искр (вместо эмодзи)
function createParticles() {
  if (!particlesContainer) return;
  particlesContainer.innerHTML = '';

  for (let i = 0; i < 45; i++) {
    const spark = document.createElement('div');
    spark.classList.add('ember-spark');

    const size = Math.random() * 5 + 2;
    const isGold = Math.random() > 0.45;
    spark.style.width = `${size}px`;
    spark.style.height = `${size}px`;
    spark.style.background = isGold ? '#f5c542' : '#ff331f';
    spark.style.boxShadow = isGold
      ? '0 0 12px 3px rgba(245, 197, 66, 0.8)'
      : '0 0 12px 3px rgba(255, 51, 31, 0.85)';

    spark.style.left = `${Math.random() * 100}vw`;
    spark.style.top = `${Math.random() * 100}vh`;

    const tx = (Math.random() - 0.5) * 260;
    const ty = -(Math.random() * 350 + 120);
    spark.style.setProperty('--tx', `${tx}px`);
    spark.style.setProperty('--ty', `${ty}px`);
    spark.style.setProperty('--duration', `${Math.random() * 5 + 4}s`);
    spark.style.animationDelay = `${Math.random() * 3}s`;

    particlesContainer.appendChild(spark);
  }
}

// 6. Перетаскивание карточек (не блокирует кнопки и не улетает за экран)
let topZIndex = 30;

cards.forEach(card => {
  let isDragging = false;
  let startX, startY, initialLeft, initialTop;

  card.addEventListener('mousedown', (e) => {
    if (window.innerWidth <= 900 || e.target.closest('button, a')) return;

    isDragging = true;
    topZIndex++;
    card.style.zIndex = topZIndex;
    card.style.animation = 'none';

    startX = e.clientX;
    startY = e.clientY;
    const rect = card.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;

    card.style.left = `${initialLeft}px`;
    card.style.top = `${initialTop}px`;
    card.style.right = 'auto';
    card.style.bottom = 'auto';
    e.preventDefault();
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    const maxLeft = window.innerWidth - card.offsetWidth;
    const maxTop = window.innerHeight - card.offsetHeight;
    const newLeft = Math.max(0, Math.min(initialLeft + dx, maxLeft));
    const newTop = Math.max(0, Math.min(initialTop + dy, maxTop));

    card.style.left = `${newLeft}px`;
    card.style.top = `${newTop}px`;
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      card.style.animation = 'flyAround 14s infinite ease-in-out alternate';
    }
  });
});

// 7. Живые искры пепла при наведении на карточку "Рукописи не горят"
if (fireCard) {
  let emberInterval;
  fireCard.addEventListener('mouseenter', () => {
    emberInterval = setInterval(() => {
      const ember = document.createElement('span');
      ember.style.position = 'absolute';
      ember.style.bottom = '0px';
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.width = `${Math.random() * 4 + 2}px`;
      ember.style.height = ember.style.width;
      ember.style.background = Math.random() > 0.4 ? '#f5c542' : '#ff4500';
      ember.style.borderRadius = '50%';
      ember.style.boxShadow = '0 0 8px #ff4500';
      ember.style.pointerEvents = 'none';
      ember.style.zIndex = '5';

      fireCard.appendChild(ember);

      const driftX = (Math.random() - 0.5) * 60;
      const anim = ember.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${driftX}px, -160px) scale(0)`, opacity: 0 }
      ], {
        duration: Math.random() * 1000 + 1000,
        easing: 'ease-out'
      });

      anim.onfinish = () => ember.remove();
    }, 110);
  });

  fireCard.addEventListener('mouseleave', () => {
    clearInterval(emberInterval);
  });
}
