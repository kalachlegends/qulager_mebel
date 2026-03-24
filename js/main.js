/* ================================================
   QUALAGER MEBEL — Main JavaScript
   ================================================ */

'use strict';

/* ---- Preloader ---- */
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const hide = () => {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
    initHeroAnimation();
  };

  document.body.style.overflow = 'hidden';

  if (document.readyState === 'complete') {
    setTimeout(hide, 1800);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 1800));
  }
})();


/* ---- Custom Cursor ---- */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  let raf;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    raf = requestAnimationFrame(animateFollower);
  }
  animateFollower();

  const hoverEls = document.querySelectorAll(
    'a, button, .service-card, .gallery__item, .palette-swatch, .gallery__filter, .palette__tab'
  );

  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('cursor--hover');
      follower.classList.add('cursor--hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('cursor--hover');
      follower.classList.remove('cursor--hover');
    });
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '1';
  });
})();


/* ---- Scroll Progress Bar ---- */
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? scrolled / total : 0;
    bar.style.transform = `scaleX(${progress})`;
  }, { passive: true });
})();


/* ---- Header Scroll Behaviour ---- */
(function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;

    if (current > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = current;
  }, { passive: true });
})();


/* ---- Active Nav Highlight ---- */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.header__link');

  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.header__link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();


/* ---- Mobile Nav ---- */
(function initMobileNav() {
  const burger    = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  const close     = document.getElementById('mobileClose');
  const links     = document.querySelectorAll('.mobile-nav__link, .mobile-nav__cta');

  if (!burger || !mobileNav) return;

  const openNav = () => {
    mobileNav.classList.add('open');
    burger.classList.add('active');
    document.body.classList.add('menu-open');
  };

  const closeNav = () => {
    mobileNav.classList.remove('open');
    burger.classList.remove('active');
    document.body.classList.remove('menu-open');
  };

  burger.addEventListener('click', openNav);
  close && close.addEventListener('click', closeNav);
  links.forEach(l => l.addEventListener('click', closeNav));

  mobileNav.addEventListener('click', (e) => {
    if (e.target === mobileNav) closeNav();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });
})();


/* ---- Smooth Scroll for all anchor links ---- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const headerH = document.getElementById('header')?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ---- Hero Parallax ---- */
(function initParallax() {
  const heroBg = document.querySelector('.hero__gradient');
  if (!heroBg) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.5) {
      heroBg.style.transform = `translateY(${y * 0.4}px)`;
    }
  }, { passive: true });
})();


/* ---- Hero Particles ---- */
(function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const count = window.matchMedia('(max-width: 768px)').matches ? 16 : 32;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size    = Math.random() * 3 + 1;
    const left    = Math.random() * 100;
    const delay   = Math.random() * 12;
    const dur     = Math.random() * 10 + 10;
    const drift   = (Math.random() - 0.5) * 200 + 'px';
    const opacity = Math.random() * 0.5 + 0.1;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      background: rgba(201,169,110,${opacity});
      --duration: ${dur}s;
      --delay: -${delay}s;
      --drift: ${drift};
    `;

    container.appendChild(p);
  }
})();


/* ---- Hero Title Character Animation ---- */
function initHeroAnimation() {
  const lines = document.querySelectorAll('.hero__title-line');

  lines.forEach((line, lineIdx) => {
    const text = line.textContent;
    line.innerHTML = '';
    [...text].forEach((char, charIdx) => {
      if (char === ' ') {
        line.appendChild(document.createTextNode(' '));
        return;
      }
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = char;
      const delay = lineIdx * 220 + charIdx * 45;
      span.style.transitionDelay = delay + 'ms';
      line.appendChild(span);
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        line.querySelectorAll('.char').forEach(c => c.classList.add('visible'));
      });
    });
  });

  document.querySelectorAll('[data-delay]').forEach(el => {
    const delay = parseInt(el.dataset.delay) || 0;
    setTimeout(() => el.classList.add('visible'), delay + 600);
  });
}


/* ---- Scroll Reveal (IntersectionObserver) ---- */
(function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseInt(el.dataset.delay) || 0;

      setTimeout(() => {
        el.classList.add('visible');
      }, delay);

      observer.unobserve(el);
    });
  }, {
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  });

  els.forEach(el => observer.observe(el));
})();


/* ---- Animated Counters ---- */
(function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const animateCounter = (el) => {
    const target   = parseInt(el.dataset.target);
    const duration = 1800;
    const start    = performance.now();

    const update = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOut(progress);
      el.textContent = Math.round(eased * target);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
        el.classList.add('done');
      }
    };
    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();


/* ---- Service Cards 3D Tilt ---- */
(function initTilt() {
  const cards = document.querySelectorAll('.service-card');
  if (window.matchMedia('(max-width: 768px)').matches) return;

  cards.forEach((card, i) => {
    card.dataset.num = String(i + 1).padStart(2, '0');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `
        translateY(-6px)
        rotateX(${-y * 8}deg)
        rotateY(${x * 8}deg)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ---- Palette Tabs ---- */
(function initPalette() {
  const tabs = document.querySelectorAll('.palette__tab');
  const grids = document.querySelectorAll('.palette__grid');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.cat;

      tabs.forEach(t => t.classList.remove('palette__tab--active'));
      tab.classList.add('palette__tab--active');

      grids.forEach(g => {
        g.classList.remove('palette__grid--active');
        g.style.display = 'none';
      });

      const target = document.getElementById('cat-' + cat);
      if (target) {
        target.style.display = 'grid';
        target.classList.add('palette__grid--active');

        target.querySelectorAll('.palette-swatch').forEach((s, i) => {
          s.style.opacity = '0';
          s.style.transform = 'scale(0.88)';
          setTimeout(() => {
            s.style.opacity = '';
            s.style.transform = '';
            s.classList.add('visible');
          }, i * 60);
        });
      }
    });
  });
})();


/* ---- Gallery Filter ---- */
(function initGalleryFilter() {
  const filters = document.querySelectorAll('.gallery__filter');
  const items   = document.querySelectorAll('.gallery__item');
  if (!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filters.forEach(b => b.classList.remove('gallery__filter--active'));
      btn.classList.add('gallery__filter--active');

      items.forEach((item, i) => {
        const cat = item.dataset.category;
        const show = filter === 'all' || cat === filter;

        if (show) {
          item.classList.remove('gallery--hide');
          item.classList.remove('gallery--hiding');
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = '';
          }, i * 60);
        } else {
          item.classList.add('gallery--hiding');
          item.classList.remove('gallery--hide');
          setTimeout(() => {
            item.classList.add('gallery--hide');
            item.classList.remove('gallery--hiding');
          }, 350);
        }
      });
    });
  });
})();


/* ---- Gallery Lightbox ---- */
(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const content  = document.getElementById('lightboxContent');
  const caption  = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn  = document.getElementById('lightboxPrev');
  const nextBtn  = document.getElementById('lightboxNext');

  if (!lightbox) return;

  const items = Array.from(document.querySelectorAll('.gallery__item'));
  let currentIdx = 0;

  const getVisible = () => items.filter(i => !i.classList.contains('gallery--hide'));

  const showItem = (idx) => {
    const visible = getVisible();
    if (!visible.length) return;
    idx = ((idx % visible.length) + visible.length) % visible.length;
    currentIdx = idx;

    const item      = visible[idx];
    const imgEl     = item.querySelector('.gallery__img');
    const placeholder = item.querySelector('.gallery__placeholder');
    const title     = item.querySelector('.gallery__title')?.textContent || '';
    const cat       = item.querySelector('.gallery__cat')?.textContent || '';

    content.innerHTML = '';
    if (imgEl) {
      const img = document.createElement('img');
      img.src = imgEl.src;
      img.alt = imgEl.alt;
      img.style.maxWidth = '90vw';
      img.style.maxHeight = '80vh';
      img.style.borderRadius = '12px';
      img.style.objectFit = 'contain';
      content.appendChild(img);
    } else if (placeholder) {
      const clone = placeholder.cloneNode(true);
      clone.style.width  = '70vw';
      clone.style.maxWidth = '800px';
      clone.style.height = 'auto';
      clone.style.minHeight = '400px';
      clone.style.borderRadius = '12px';
      content.appendChild(clone);
    }
    caption.textContent = title + (cat ? ' · ' + cat : '');
  };

  const open = (idx) => {
    showItem(idx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.gallery__zoom').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = btn.closest('.gallery__item');
      const visible = getVisible();
      const idx = visible.indexOf(item);
      open(idx >= 0 ? idx : 0);
    });
  });

  document.querySelectorAll('.gallery__item-inner').forEach((inner) => {
    inner.addEventListener('click', (e) => {
      if (e.target.closest('.gallery__zoom')) return;
      const item = inner.closest('.gallery__item');
      const visible = getVisible();
      const idx = visible.indexOf(item);
      open(idx >= 0 ? idx : 0);
    });
  });

  closeBtn && closeBtn.addEventListener('click', close);
  prevBtn  && prevBtn.addEventListener('click', () => showItem(currentIdx - 1));
  nextBtn  && nextBtn.addEventListener('click', () => showItem(currentIdx + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  showItem(currentIdx - 1);
    if (e.key === 'ArrowRight') showItem(currentIdx + 1);
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      dx < 0 ? showItem(currentIdx + 1) : showItem(currentIdx - 1);
    }
  }, { passive: true });
})();


/* ---- Order Form ---- */
(function initForm() {
  const form    = document.getElementById('orderForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  const validate = (input) => {
    const group = input.closest('.form-group');
    if (!group) return true;
    const valid = input.checkValidity() && (input.value.trim() !== '' || !input.required);
    group.classList.toggle('error', !valid && input.dataset.touched);
    return valid;
  };

  form.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('blur', () => {
      input.dataset.touched = '1';
      validate(input);
    });
    input.addEventListener('input', () => {
      if (input.dataset.touched) validate(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allValid = true;

    form.querySelectorAll('.form-input').forEach(input => {
      input.dataset.touched = '1';
      if (!validate(input)) allValid = false;
    });

    if (!allValid) {
      const firstError = form.querySelector('.form-group.error .form-input');
      firstError && firstError.focus();
      return;
    }

    const btn = document.getElementById('formSubmit');
    btn.disabled = true;
    btn.querySelector('.form-submit__text').textContent = 'Отправляем...';

    setTimeout(() => {
      form.style.opacity = '0';
      form.style.transform = 'translateY(-20px)';
      form.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

      setTimeout(() => {
        form.style.display = 'none';
        success && success.classList.add('visible');
      }, 400);
    }, 900);
  });
})();


/* ---- Ripple Effect ---- */
(function initRipple() {
  document.querySelectorAll('.btn--gold, .btn--outline').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const container = this.querySelector('.ripple-container');
      if (!container) return;

      const rect   = container.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height) * 2;
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;

      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.cssText = `
        width:  ${size}px;
        height: ${size}px;
        left:   ${x}px;
        top:    ${y}px;
      `;
      container.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
})();


/* ---- Scroll To Top ---- */
(function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ---- Phone Input Mask ---- */
(function initPhoneMask() {
  const phone = document.getElementById('formPhone');
  if (!phone) return;

  phone.addEventListener('input', function() {
    let v = this.value.replace(/\D/g, '');
    if (v.startsWith('7') || v.startsWith('8')) v = v.slice(1);
    let formatted = '';
    if (v.length === 0) {
      formatted = '';
    } else if (v.length <= 3) {
      formatted = `+7 (${v}`;
    } else if (v.length <= 6) {
      formatted = `+7 (${v.slice(0,3)}) ${v.slice(3)}`;
    } else if (v.length <= 8) {
      formatted = `+7 (${v.slice(0,3)}) ${v.slice(3,6)}-${v.slice(6)}`;
    } else {
      formatted = `+7 (${v.slice(0,3)}) ${v.slice(3,6)}-${v.slice(6,8)}-${v.slice(8,10)}`;
    }
    this.value = formatted;
  });
})();


/* ---- Process step visibility tracking ---- */
(function initProcessSteps() {
  const steps = document.querySelectorAll('.process__step');
  if (!steps.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.4 });

  steps.forEach(s => observer.observe(s));
})();


/* ---- Palette initial animation ---- */
(function initPaletteReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const swatches = entry.target.querySelectorAll('.palette-swatch');
      swatches.forEach((s, i) => {
        const delay = parseInt(s.dataset.delay) || i * 60;
        setTimeout(() => s.classList.add('visible'), delay);
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  const activeGrid = document.querySelector('.palette__grid--active');
  if (activeGrid) observer.observe(activeGrid);
})();


/* ---- Gallery items initial scroll reveal ---- */
(function initGalleryReveal() {
  const items = document.querySelectorAll('.gallery__item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = '';
      }, 80 * Array.from(items).indexOf(el));
      observer.unobserve(el);
    });
  }, { threshold: 0.05 });

  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
  });
})();
