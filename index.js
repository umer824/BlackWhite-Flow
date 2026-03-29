const body       = document.getElementById('body');
const themeBtn   = document.getElementById('theme-toggle');
const knob       = document.getElementById('toggle-knob');
let isDark = true;

function syncTheme() {
  if (isDark) {
    body.classList.remove('light');
    knob.classList.remove('active');
    knob.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
  } else {
    body.classList.add('light');
    knob.classList.add('active');
    knob.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }
}
syncTheme();

themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  syncTheme();
});

/* ── Sticky Navbar ────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* ── Mobile Menu ──────────────────────────────────────── */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');
const b1 = document.getElementById('b1');
const b2 = document.getElementById('b2');
const b3 = document.getElementById('b3');
let menuOpen = false;

burger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  // Animate hamburger → X
  if (menuOpen) {
    b1.style.transform = 'rotate(45deg) translate(4px, 4px)';
    b2.style.opacity   = '0';
    b3.style.transform = 'rotate(-45deg) translate(4px, -4px)';
  } else {
    b1.style.transform = b3.style.transform = '';
    b2.style.opacity   = '1';
  }
});

document.querySelectorAll('.close-menu').forEach(el => {
  el.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    b1.style.transform = b3.style.transform = '';
    b2.style.opacity   = '1';
  });
});

/* ── FAQ Accordion ────────────────────────────────────── */
document.querySelectorAll('.faq-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item   = trigger.parentElement;
    const body   = item.querySelector('.faq-body');
    const icon   = trigger.querySelector('.faq-icon');
    const isOpen = body.classList.contains('open');

    // close all
    document.querySelectorAll('.faq-body').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = '');

    if (!isOpen) {
      body.classList.add('open');
      icon.style.transform = 'rotate(180deg)';
    }
  });
});

/* ── Scroll Reveal ────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

/* ── Smooth scroll for nav links ──────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ══════════════════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════════════════ */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');

// Only activate on devices with a fine pointer (mouse/trackpad)
if (window.matchMedia('(pointer: fine)').matches) {
  let mx = -999, my = -999;
  let rx = -999, ry = -999;
  let trailTimer = 0;
  let trailCount = 0;

  // Move dot instantly
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';

    // Spawn a tiny trail particle every ~40ms
    const now = Date.now();
    if (now - trailTimer > 40) {
      trailTimer = now;
      spawnTrail(mx, my);
    }

    // Lag ring toward cursor
    animateRing();
  });

  // Ring follows with slight lag
  function animateRing() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    if (Math.abs(mx - rx) > 0.3 || Math.abs(my - ry) > 0.3) {
      requestAnimationFrame(animateRing);
    }
  }

  // Click pulse
  document.addEventListener('mousedown', () => {
    dot.classList.add('clicking');
    ring.classList.add('clicking');
  });
  document.addEventListener('mouseup', () => {
    dot.classList.remove('clicking');
    ring.classList.remove('clicking');
  });

  // Hover on interactive elements
  const interactiveSelectors = 'a, button, [role="button"], input, label, .feat-card, .faq-trigger, .price-card';
  document.querySelectorAll(interactiveSelectors).forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('on-link');
      ring.classList.add('on-link');
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('on-link');
      ring.classList.remove('on-link');
    });
  });

  // Trail particle
  function spawnTrail(x, y) {
    const t = document.createElement('div');
    t.className = 'cursor-trail';
    const size = Math.random() * 4 + 2;
    t.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;opacity:.4;`;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 600);
  }
}

/* ══════════════════════════════════════════════════════
   SCROLL EMOJI BURST + WHEEL RING
══════════════════════════════════════════════════════ */
const SCROLL_EMOJIS = ['u','m','e','r','j','a','h','a','n','g','i','r'];
const pill = document.getElementById('scroll-pill');

let lastScrollY   = window.scrollY;
let scrollBurstTimer = 0;
let burstCount    = 0;    // throttle bursts
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;

// Track cursor position for placing emoji bursts
document.addEventListener('mousemove', e => {
  cursorX = e.clientX;
  cursorY = e.clientY;
});

// Hide scroll pill after user starts scrolling
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  if (sy > 80) pill.classList.add('hide');
  else pill.classList.remove('hide');
  lastScrollY = sy;
}, { passive: true });

// Wheel event → emoji burst + ring
window.addEventListener('wheel', e => {
  const now = Date.now();
  if (now - scrollBurstTimer < 160) return; // throttle to ~6/sec
  scrollBurstTimer = now;

  const goingDown = e.deltaY > 0;

  // Spawn 3–5 emojis
  const count = 3 + Math.floor(Math.random() * 3);
  for (let i = 0; i < count; i++) {
    setTimeout(() => spawnScrollEmoji(cursorX, cursorY, goingDown), i * 55);
  }

  // Spawn a ripple ring at cursor
  spawnWheelRing(cursorX, cursorY);

}, { passive: true });

// Touch scroll → emoji burst (mobile)
let lastTouchY = null;
document.addEventListener('touchmove', e => {
  const ty = e.touches[0].clientY;
  const now = Date.now();
  if (now - scrollBurstTimer < 220) return;
  scrollBurstTimer = now;

  const goingDown = lastTouchY !== null && ty < lastTouchY;
  lastTouchY = ty;

  const cx = e.touches[0].clientX;
  const cy = e.touches[0].clientY;
  const count = 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < count; i++) {
    setTimeout(() => spawnScrollEmoji(cx, cy, goingDown), i * 60);
  }
}, { passive: true });

document.addEventListener('touchend', () => { lastTouchY = null; });

function spawnScrollEmoji(x, y, goingDown) {
  const em = document.createElement('div');
  em.className = 'scroll-emoji';

  // Pick a random emoji
  const emoji = SCROLL_EMOJIS[Math.floor(Math.random() * SCROLL_EMOJIS.length)];
  em.textContent = emoji;

  // Random spread: horizontal scatter, vertical toward scroll direction
  const ex = (Math.random() - 0.5) * 120;           // ±60px horizontal
  const ey = goingDown
    ? 40  + Math.random() * 80                        // downward
    : -(40 + Math.random() * 80);                     // upward

  em.style.cssText = `
    left: ${x}px;
    top:  ${y}px;
    --ex: ${ex}px;
    --ey: ${ey}px;
    font-size: ${0.9 + Math.random() * 0.8}rem;
    animation-delay: ${Math.random() * 80}ms;
    animation-duration: ${0.85 + Math.random() * 0.35}s;
  `;
  document.body.appendChild(em);
  setTimeout(() => em.remove(), 1500);
}

function spawnWheelRing(x, y) {
  const r = document.createElement('div');
  r.className = 'wheel-ring';
  r.style.left = x + 'px';
  r.style.top  = y + 'px';
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 600);
}

/* ══════════════════════════════════════════════════════════
   SCROLL-DRIFT TEXT ANIMATION ENGINE
   rAF loop — reads scroll, interpolates per-element transforms
   Zero layout jank: only transform + opacity (compositor-only)
══════════════════════════════════════════════════════════ */
(function initDriftEngine() {

  // ── Config per drift type ──────────────────────────────
  //  Each rule describes how the element moves as scroll
  //  progress (0=just entered viewport, 1=center, 2=leaving)
  //  maps to transform components.
  //
  //  progress 0   → element enters from bottom
  //  progress 0.5 → element is centered in viewport
  //  progress 1   → element has left the top
  //
  //  translateX: + = right, − = left  (px, will be scaled by viewport)
  //  skewX: subtle tilt
  //  opacity: 0-1
  //  scale: multiplier

  const DRIFT_RULES = {
    // Large headings: slide from alternating sides, slight skew
    'heading': (p) => {
      // p: 0 (entering) → 1 (leaving top)
      // sweet spot is p ≈ 0.3–0.7
      const t = smoothstep(0.05, 0.45, p);   // 0→1 as enters
      const o = 1 - smoothstep(0.6, 0.98, p); // 1→0 as leaves
      const tx = lerp(40, 0, t);              // slides in from right
      const sk = lerp(1.5, 0, t);             // untwists
      const sc = lerp(0.95, 1, t);
      return { tx, ty: 0, sk, sc, op: clamp(o * t * 2, 0, 1) };
    },

    // Paragraph: gentle horizontal drift, alternating L/R
    'para-left': (p) => {
      const t = smoothstep(0.08, 0.42, p);
      const o = 1 - smoothstep(0.65, 0.99, p);
      const tx = lerp(-32, 0, t);
      return { tx, ty: 0, sk: 0, sc: 1, op: clamp(o * t * 2.5, 0, 1) };
    },
    'para-right': (p) => {
      const t = smoothstep(0.08, 0.42, p);
      const o = 1 - smoothstep(0.65, 0.99, p);
      const tx = lerp(32, 0, t);
      return { tx, ty: 0, sk: 0, sc: 1, op: clamp(o * t * 2.5, 0, 1) };
    },

    // Badge ribbons: slide in fast from sides
    'ribbon-left': (p) => {
      const t = smoothstep(0.02, 0.3, p);
      const o = 1 - smoothstep(0.7, 1.0, p);
      return { tx: lerp(-60, 0, t), ty: 0, sk: 0, sc: 1, op: clamp(t * o * 3, 0, 1) };
    },
    'ribbon-right': (p) => {
      const t = smoothstep(0.02, 0.3, p);
      const o = 1 - smoothstep(0.7, 1.0, p);
      return { tx: lerp(60, 0, t), ty: 0, sk: 0, sc: 1, op: clamp(t * o * 3, 0, 1) };
    },

    // Step titles: fan from different directions
    'step-left': (p) => {
      const t = smoothstep(0.1, 0.45, p);
      return { tx: lerp(-50, 0, t), ty: 0, sk: lerp(2, 0, t), sc: 1, op: clamp(t * 2, 0, 1) };
    },
    'step-center': (p) => {
      const t = smoothstep(0.1, 0.45, p);
      return { tx: 0, ty: lerp(20, 0, t), sk: 0, sc: lerp(0.9, 1, t), op: clamp(t * 2, 0, 1) };
    },
    'step-right': (p) => {
      const t = smoothstep(0.1, 0.45, p);
      return { tx: lerp(50, 0, t), ty: 0, sk: lerp(-2, 0, t), sc: 1, op: clamp(t * 2, 0, 1) };
    },
  };

  // ── Maths helpers ──────────────────────────────────────
  function lerp(a, b, t)          { return a + (b - a) * t; }
  function clamp(v, lo, hi)       { return Math.min(hi, Math.max(lo, v)); }
  function smoothstep(e0, e1, x)  {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // ── Collect all drift elements ─────────────────────────
  const driftEls = [];
  document.querySelectorAll('[data-drift]').forEach(el => {
    const type = el.getAttribute('data-drift');
    if (!DRIFT_RULES[type]) return;
    driftEls.push({ el, type, rule: DRIFT_RULES[type] });
  });

  // ── Viewport / scroll state ────────────────────────────
  let scrollY   = window.scrollY;
  let targetSY  = scrollY;
  let vh        = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  const docH    = () => document.documentElement.scrollHeight - vh;

  window.addEventListener('scroll', () => { targetSY = window.scrollY; }, { passive: true });
  window.addEventListener('resize', () => {
    vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  });

  // ── Scroll progress bar ────────────────────────────────
  const progressBar = document.getElementById('scroll-progress-bar');

  // ── rAF loop ───────────────────────────────────────────
  let lastRAF = 0;
  function tick(ts) {
    requestAnimationFrame(tick);

    // Throttle to 60fps cap
    if (ts - lastRAF < 14) return;
    lastRAF = ts;

    // Smooth-damp scrollY
    scrollY += (targetSY - scrollY) * 0.12;

    // Update progress bar
    if (progressBar) {
      progressBar.style.width = clamp((scrollY / docH()) * 100, 0, 100) + '%';
    }

    // Animate each drift element
    driftEls.forEach(({ el, rule }) => {
      const rect = el.getBoundingClientRect();

      // Scroll progress through viewport:
      // 0 = bottom of screen, 1 = top of screen (fully scrolled past)
      const p = clamp(1 - (rect.bottom / (vh + rect.height)), 0, 1);

      const { tx, ty, sk, sc, op } = rule(p);

      el.style.transform = `translateX(${tx.toFixed(2)}px) translateY(${ty.toFixed(2)}px) skewX(${sk.toFixed(3)}deg) scale(${sc.toFixed(4)})`;
      el.style.opacity   = op.toFixed(4);
    });
  }
  requestAnimationFrame(tick);

  // ── Character-split animation for hero headline ────────
  // Splits each word of h1 into a <span class="drift-word">
  // and staggers their entry on first load
  const heroH1 = document.querySelector('section h1');
  if (heroH1) {
    // Only split the text nodes (not the <span> inside)
    heroH1.childNodes.forEach(node => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const words = node.textContent.split(/(\s+)/);
      const frag  = document.createDocumentFragment();
      words.forEach((word, i) => {
        if (/^\s+$/.test(word)) {
          frag.appendChild(document.createTextNode(word));
        } else {
          const sp = document.createElement('span');
          sp.className = 'drift-word';
          sp.textContent = word;
          sp.style.cssText = `
            opacity: 0;
            transform: translateY(24px) skewX(4deg);
            transition: opacity 0.55s cubic-bezier(.22,.61,.36,1) ${i * 55}ms,
                        transform 0.55s cubic-bezier(.22,.61,.36,1) ${i * 55}ms;
          `;
          frag.appendChild(sp);
        }
      });
      node.replaceWith(frag);
    });

    // Trigger after paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroH1.querySelectorAll('.drift-word').forEach(w => {
          w.style.opacity   = '1';
          w.style.transform = 'translateY(0) skewX(0deg)';
        });
      });
    });
  }

  // ── Scroll velocity pulse: brief green flash on fast scroll ─
  let lastSY2 = window.scrollY, velTimer = null;
  const flash = document.createElement('div');
  flash.style.cssText = `
    position:fixed; inset:0; z-index:9993; pointer-events:none;
    background: radial-gradient(ellipse at center, rgba(34,197,94,.06) 0%, transparent 70%);
    opacity:0; transition: opacity .25s ease;
  `;
  document.body.appendChild(flash);

  window.addEventListener('scroll', () => {
    const vel = Math.abs(window.scrollY - lastSY2);
    lastSY2 = window.scrollY;
    if (vel > 40) {
      flash.style.opacity = '1';
      clearTimeout(velTimer);
      velTimer = setTimeout(() => { flash.style.opacity = '0'; }, 180);
    }
  }, { passive: true });

})();
