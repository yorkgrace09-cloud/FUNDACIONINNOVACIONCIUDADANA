/**
 * FUNDACIÓN INNOVACIÓN CIUDADANA - Production Optimized Script (dist)
 * Multi-Browser & Auto Device Detection (Desktop / Mobile / Tablet)
 */

(function () {
  'use strict';

  // 1. Device & Browser Capabilities Detection
  const ua = navigator.userAgent;
  const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) || (window.innerWidth <= 768);
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

  const docEl = document.documentElement;
  if (isMobileDevice) {
    docEl.classList.add('device-mobile');
    docEl.classList.remove('device-desktop');
  } else {
    docEl.classList.add('device-desktop');
    docEl.classList.remove('device-mobile');
  }

  if (isTouchDevice) {
    docEl.classList.add('has-touch');
  } else {
    docEl.classList.add('no-touch');
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 2. Mobile Menu Drawer Toggle Logic
    const mobileToggleBtn = document.getElementById('mobileToggleBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileCloseBtn = document.getElementById('mobileCloseBtn');
    const drawerBackdrop = document.getElementById('drawerBackdrop');

    function openMobileDrawer() {
      if (mobileDrawer && drawerBackdrop) {
        mobileDrawer.classList.add('open');
        drawerBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    }

    function closeMobileDrawer() {
      if (mobileDrawer && drawerBackdrop) {
        mobileDrawer.classList.remove('open');
        drawerBackdrop.classList.remove('open');
        document.body.style.overflow = '';
      }
    }

    if (mobileToggleBtn) mobileToggleBtn.addEventListener('click', openMobileDrawer);
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeMobileDrawer);

    // 3. Category Filter Logic for Actualidad page
    const filterButtons = document.querySelectorAll('.filter-btn');
    const newsCards = document.querySelectorAll('.news-card[data-category]');

    if (filterButtons.length > 0 && newsCards.length > 0) {
      filterButtons.forEach(button => {
        button.addEventListener('click', () => {
          filterButtons.forEach(btn => btn.classList.remove('active'));
          button.classList.add('active');

          const category = button.getAttribute('data-filter');
          newsCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
              card.style.display = 'block';
            } else {
              card.style.display = 'none';
            }
          });
        });
      });
    }

    // 4. Contact Form Handler (Simulated Async Network Request)
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm && formStatus) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ENVIANDO...';

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;

          formStatus.style.display = 'block';
          formStatus.innerHTML = `
            <div style="background:#D1FAE5; border:1px solid #10B981; color:#065F46; padding:1rem 1.25rem; border-radius:12px; font-weight:600; font-size:0.95rem;">
              <i class="fa-solid fa-circle-check"></i> ¡Mensaje enviado con éxito! Gracias por comunicarte con la Fundación Innovación Ciudadana. Nos pondremos en contacto contigo a la brevedad.
            </div>
          `;
          contactForm.reset();

          setTimeout(() => {
            formStatus.style.display = 'none';
          }, 7000);
        }, 1200);
      });
    }

    // 5. Hardware Accelerated Floating Hexagon Gravity Animation
    createHexagonAnimation();
  });

  function createHexagonAnimation() {
    let canvas = document.getElementById('hexagonCanvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'hexagonCanvas';
      canvas.style.position = 'fixed';
      canvas.style.top = '0';
      canvas.style.left = '0';
      canvas.style.width = '100vw';
      canvas.style.height = '100vh';
      canvas.style.pointerEvents = 'none';
      canvas.style.zIndex = '0';
      canvas.style.opacity = '0.7';
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const hexColors = [
      'rgba(0, 78, 137, ',   // Navy
      'rgba(0, 168, 150, ',  // Teal
      'rgba(76, 175, 80, ',  // Green
      'rgba(255, 193, 7, ',  // Yellow
      'rgba(229, 57, 53, ',  // Red
      'rgba(255, 107, 0, '   // Orange
    ];

    class HexagonParticle {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.size = Math.random() * 110 + 90;
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : -this.size * 2;
        this.speedY = Math.random() * 1.2 + 0.6;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.01;
        this.colorPrefix = hexColors[Math.floor(Math.random() * hexColors.length)];
        this.baseOpacity = Math.random() * 0.22 + 0.12;
        this.opacity = this.baseOpacity;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;

        const fadeStart = height * 0.85;
        if (this.y > fadeStart) {
          const factor = 1 - (this.y - fadeStart) / (height - fadeStart);
          this.opacity = Math.max(0, this.baseOpacity * factor);
        } else {
          this.opacity = this.baseOpacity;
        }

        if (this.y > height + this.size * 2 || this.opacity <= 0) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i;
          const xPos = this.size * Math.cos(angle);
          const yPos = this.size * Math.sin(angle);
          if (i === 0) ctx.moveTo(xPos, yPos);
          else ctx.lineTo(xPos, yPos);
        }
        ctx.closePath();
        ctx.fillStyle = this.colorPrefix + this.opacity + ')';
        ctx.fill();
        ctx.restore();
      }
    }

    const particleCount = window.innerWidth <= 768 ? 5 : 8;
    const particles = Array.from({ length: particleCount }, () => new HexagonParticle());

    function animate() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    }

    animate();
  }
})();
