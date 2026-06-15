/* ============================================
   PROPOSAL WEBSITE — APPLICATION LOGIC
   ============================================ */
(function () {
  'use strict';
  // ==========================================
  // CONFIGURATION — Customize these values!
  // ==========================================
  const CONFIG = {
    // Login credentials
    herName: 'My Love',                // Pre-filled username
    password: '14022024',              // Password (e.g., anniversary: DDMMYYYY)
    // Error messages — shown randomly on wrong password
    errorMessages: [
      "Hmm, that's not it… try our special date 💕",
      "Nope! Think harder, my love 🤔",
      "Wrong password! Hint: it's a date we'll never forget 💘",
      "Almost! But not quite… try again 🌹",
      "That's not the magic word… or date 😘",
    ],
    // Gallery captions (match the order of images in HTML)
    galleryCaptions: [
      'The day it all began ✨',
      'Our favorite adventure 🌄',
      "That sunset we'll never forget 🌅",
      'Every moment with you 💫',
      'Us, always 💖',
      'Forever starts here 🥂',
    ],
    // Love note cards (front label + back message)
    loveNotes: [
      {
        emoji: '💖',
        title: 'Your Smile',
        note: 'The way you smile lights up every room and makes even my worst days feel like magic.',
        backEmoji: '✨',
      },
      {
        emoji: '🌍',
        title: 'Our Adventures',
        note: "Every adventure is better because you're beside me. I'd travel every road again with you.",
        backEmoji: '🗺️',
      },
      {
        emoji: '🤗',
        title: 'Your Warmth',
        note: "Your hugs feel like home. In your arms, the whole world disappears and it's just us.",
        backEmoji: '🏡',
      },
      {
        emoji: '🌙',
        title: 'Late Night Talks',
        note: "I fall in love with you all over again in every late-night conversation we share.",
        backEmoji: '💬',
      },
    ],
    // Celebration message
    celebrationTitle: "She Said Yes! 💍",
    celebrationMessage: "You've made me the happiest person in the world. Here's to forever, together. I love you more than words could ever say.",
  };
  // ==========================================
  // DOM ELEMENTS
  // ==========================================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);
  const loginScreen    = $('.login-screen');
  const loginForm      = $('#login-form');
  const usernameInput  = $('#username');
  const passwordInput  = $('#password');
  const loginError     = $('.login-error');
  const mainContent    = $('.main-content');
  const btnYes         = $('.btn-yes');
  const btnNo          = $('.btn-no');
  const celebration    = $('.celebration-overlay');
  const confettiCanvas = $('#confetti-canvas');
  // ==========================================
  // INIT
  // ==========================================
  function init() {
    // Pre-fill username
    if (usernameInput) {
      usernameInput.value = CONFIG.herName;
    }
    // Populate love note cards
    populateLoveNotes();
    // Populate gallery captions
    populateGalleryCaptions();
    // Setup event listeners
    setupLogin();
    setupFlipCards();
    setupProposalButtons();
    setupScrollAnimations();
    createFloatingHearts();
  }
  // ==========================================
  // LOGIN LOGIC
  // ==========================================
  function setupLogin() {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const enteredPassword = passwordInput.value.trim();
      if (enteredPassword === CONFIG.password) {
        // Correct — reveal dashboard
        loginScreen.classList.add('hidden');
        setTimeout(() => {
          mainContent.classList.add('visible');
          triggerScrollAnimations();
        }, 400);
      } else {
        // Wrong — show playful error
        const randomMsg = CONFIG.errorMessages[
          Math.floor(Math.random() * CONFIG.errorMessages.length)
        ];
        loginError.textContent = randomMsg;
        loginError.style.opacity = '1';
        // Shake the card
        const card = $('.login-card');
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = 'shake 0.5s ease';
        passwordInput.value = '';
        passwordInput.focus();
      }
    });
  }
  // Shake keyframes (injected dynamically)
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%      { transform: translateX(-12px); }
      40%      { transform: translateX(10px); }
      60%      { transform: translateX(-8px); }
      80%      { transform: translateX(6px); }
    }
  `;
  document.head.appendChild(shakeStyle);
  // ==========================================
  // LOVE NOTES — DYNAMIC POPULATION
  // ==========================================
  function populateLoveNotes() {
    const grid = $('.notes-grid');
    if (!grid) return;
    grid.innerHTML = CONFIG.loveNotes.map((note) => `
      <div class="flip-card fade-in-up" tabindex="0" role="button" aria-label="Click to read love note: ${note.title}">
        <div class="flip-card-inner">
          <div class="flip-card-front">
            <span class="card-emoji">${note.emoji}</span>
            <h4>${note.title}</h4>
            <span class="tap-hint">Tap to reveal</span>
          </div>
          <div class="flip-card-back">
            <p>${note.note}</p>
            <span class="back-emoji">${note.backEmoji}</span>
          </div>
        </div>
      </div>
    `).join('');
  }
  // ==========================================
  // GALLERY CAPTIONS
  // ==========================================
  function populateGalleryCaptions() {
    const items = $$('.gallery-item');
    items.forEach((item, i) => {
      const overlayP = item.querySelector('.overlay p');
      if (overlayP && CONFIG.galleryCaptions[i]) {
        overlayP.textContent = CONFIG.galleryCaptions[i];
      }
    });
  }
  // ==========================================
  // FLIP CARDS
  // ==========================================
  function setupFlipCards() {
    document.addEventListener('click', function (e) {
      const card = e.target.closest('.flip-card');
      if (card) {
        card.classList.toggle('flipped');
      }
    });
    // Keyboard accessibility
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.flip-card');
        if (card) {
          e.preventDefault();
          card.classList.toggle('flipped');
        }
      }
    });
  }
  // ==========================================
  // PROPOSAL BUTTONS
  // ==========================================
  function setupProposalButtons() {
    // "Yes" — trigger celebration
    btnYes.addEventListener('click', function () {
      celebration.classList.add('active');
      startConfetti();
      // Update celebration text
      const celTitle = celebration.querySelector('h2');
      const celMsg   = celebration.querySelector('p');
      if (celTitle) celTitle.textContent = CONFIG.celebrationTitle;
      if (celMsg)   celMsg.textContent   = CONFIG.celebrationMessage;
    });
    // "No" — dodge the cursor
    const btnGroup = $('.btn-group');
    let dodgeCount = 0;
    function dodgeButton() {
      dodgeCount++;
      // Get current button position info
      const btnRect   = btnNo.getBoundingClientRect();
      const btnW      = btnRect.width;
      const btnH      = btnRect.height;
      // Safe viewport bounds with padding
      const pad   = 20;
      const viewW = window.innerWidth;
      const viewH = window.innerHeight;
      // Calculate clamped random offsets so button never leaves viewport
      const maxOffsetX = Math.min((viewW - btnW) / 2 - pad, 250);
      const maxOffsetY = Math.min((viewH - btnH) / 2 - pad, 180);
      let randX = (Math.random() - 0.5) * 2 * maxOffsetX;
      let randY = (Math.random() - 0.5) * 2 * maxOffsetY;
      // Clamp so the button's final position stays within the viewport
      const originX = btnNo.offsetLeft + btnNo.offsetParent.getBoundingClientRect().left;
      const originY = btnNo.offsetTop + btnNo.offsetParent.getBoundingClientRect().top;
      const finalX  = originX + randX;
      const finalY  = originY + randY;
      if (finalX < pad) randX += (pad - finalX);
      if (finalX + btnW > viewW - pad) randX -= (finalX + btnW - viewW + pad);
      if (finalY < pad) randY += (pad - finalY);
      if (finalY + btnH > viewH - pad) randY -= (finalY + btnH - viewH + pad);
      btnNo.style.position = 'relative';
      btnNo.style.zIndex = '10';
      btnNo.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
      btnNo.style.transform = `translate(${randX}px, ${randY}px)`;
      // Change button text playfully
      const dodgeTexts = [
        "Not this one! 😜",
        "Try again! 🏃‍♀️",
        "Nope! 🙈",
        "Can't catch me! 💨",
        "Are you sure?! 🥺",
        "Wrong button! ❤️",
        "Oops! 😏",
      ];
      btnNo.textContent = dodgeTexts[dodgeCount % dodgeTexts.length];
    }
    // Desktop: dodge on hover
    btnNo.addEventListener('mouseenter', dodgeButton);
    // Mobile: dodge on touch
    btnNo.addEventListener('touchstart', function (e) {
      e.preventDefault();
      dodgeButton();
    }, { passive: false });
  }
  // ==========================================
  // SCROLL ANIMATIONS
  // ==========================================
  function setupScrollAnimations() {
    // Only observe elements that haven't already been animated
    const elements = $$('.fade-in-up:not(.visible)');
    if (elements.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
  }
  function triggerScrollAnimations() {
    // Wait for CSS transition to finish before observing
    setTimeout(() => {
      setupScrollAnimations();
      // Force-show elements already in viewport (above the fold)
      $$('.fade-in-up:not(.visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add('visible');
        }
      });
    }, 300);
  }
  // ==========================================
  // FLOATING HEARTS (BACKGROUND)
  // ==========================================
  function createFloatingHearts() {
    const container = $('.floating-hearts');
    if (!container) return;
    const hearts = ['💕', '💖', '💗', '✨', '🌸', '💘'];
    for (let i = 0; i < 15; i++) {
      const span = document.createElement('span');
      span.classList.add('heart');
      span.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      span.style.left = Math.random() * 100 + '%';
      span.style.animationDuration = (12 + Math.random() * 18) + 's';
      span.style.animationDelay = (Math.random() * 15) + 's';
      span.style.fontSize = (0.8 + Math.random() * 1) + 'rem';
      container.appendChild(span);
    }
  }
  // ==========================================
  // CONFETTI ENGINE (Canvas-based)
  // ==========================================
  function startConfetti() {
    const canvas = confettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = [
      '#e8566c', '#f2899a', '#f8c8d4', '#d4a843',
      '#f0d080', '#fae3c8', '#ff6b81', '#5ce0a0',
      '#ffffff', '#ffd700', '#ff69b4', '#ff85a1',
    ];
    const particles = [];
    const PARTICLE_COUNT = 250;
    // Create particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: 6 + Math.random() * 8,
        h: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        speedX: (Math.random() - 0.5) * 4,
        speedY: 2 + Math.random() * 4,
        oscillation: Math.random() * Math.PI * 2,
        oscillationSpeed: 0.02 + Math.random() * 0.04,
        opacity: 0.8 + Math.random() * 0.2,
      });
    }
    let animationId;
    let startTime = Date.now();
    const DURATION = 8000; // 8 seconds
    function drawConfetti() {
      const elapsed = Date.now() - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Fade out near the end
      const fadeRatio = elapsed > DURATION - 2000
        ? 1 - (elapsed - (DURATION - 2000)) / 2000
        : 1;
      particles.forEach((p) => {
        p.x += p.speedX + Math.sin(p.oscillation) * 1.5;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        p.oscillation += p.oscillationSpeed;
        // Recycle if off-screen
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity * Math.max(fadeRatio, 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (elapsed < DURATION) {
        animationId = requestAnimationFrame(drawConfetti);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    drawConfetti();
    // Handle resize — redraw immediately after resizing canvas
    let resizeTimeout;
    function handleResize() {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
      }, 100);
    }
    window.addEventListener('resize', handleResize);
    // Cleanup after duration
    setTimeout(() => {
      cancelAnimationFrame(animationId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      window.removeEventListener('resize', handleResize);
    }, DURATION + 500);
  }
  // ==========================================
  // LAUNCH
  // ==========================================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
