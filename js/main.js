/* Forest Haven Cafe — Main Entry Point */
/* ต้องโหลดก่อน script อื่นๆ ทั้งหมด */

// ===== Global Namespace =====
window.ForestHaven = window.ForestHaven || {};

// ===== Configuration =====
ForestHaven.config = {
  apiBase: '/api', // สำหรับ production จะเปลี่ยนเป็น backend URL
  enableAnimations: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  enableCursor: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  enableParallax: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  scrollOffset: 80,
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1440
  }
};

// ===== Utility Functions =====
ForestHaven.utils = {
  // Debounce
  debounce(fn, delay) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  },

  // Throttle
  throttle(fn, limit) {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Check if element is in viewport
  isInViewport(el, offset = 0) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) - offset &&
      rect.bottom >= offset &&
      rect.left <= (window.innerWidth || document.documentElement.clientWidth) &&
      rect.right >= 0
    );
  },

  // Smooth scroll to element
  scrollTo(el, offset = 0) {
    const target = typeof el === 'string' ? document.querySelector(el) : el;
    if (!target) return;
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  },

  // Format currency (THB)
  formatCurrency(amount) {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  },

  // Format date (TH)
  formatDate(dateStr, options = {}) {
    const defaultOptions = { year: 'numeric', month: 'long', day: 'numeric', ...options };
    return new Date(dateStr).toLocaleDateString('th-TH', defaultOptions);
  },

  // Generate unique ID
  generateId(prefix = 'fh') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  },

  // Get CSS variable value
  getCSSVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  },

  // Set CSS variable
  setCSSVar(name, value) {
    document.documentElement.style.setProperty(name, value);
  },

  // Clamp value
  clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  },

  // Lerp (Linear Interpolation)
  lerp(start, end, factor) {
    return start + (end - start) * factor;
  },

  // Random range
  random(min, max) {
    return Math.random() * (max - min) + min;
  },

  // Check if mobile
  isMobile() {
    return window.innerWidth < 768;
  },

  // Check if touch device
  isTouch() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }
};

// ===== Loading Screen Controller =====
ForestHaven.LoadingScreen = (() => {
  let screen = null;
  let progress = 0;
  let isComplete = false;

  const init = () => {
    screen = document.querySelector('.loading-screen');
    if (!screen) return;

    // Simulate loading progress
    const interval = setInterval(() => {
      progress += ForestHaven.utils.random(5, 15);
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(hide, 300);
      }
      updateProgress(progress);
    }, 100);

    // Force hide after max time
    setTimeout(() => {
      if (!isComplete) hide();
    }, 5000);
  };

  const updateProgress = (value) => {
    const bar = screen?.querySelector('.loading-bar::after');
    // Progress is visual via CSS animation, could add text % here
  };

  const hide = () => {
    if (!screen || isComplete) return;
    isComplete = true;
    screen.classList.add('loading-screen--hidden');
    document.body.classList.remove('loading');
    document.body.style.overflow = '';
    
    // Trigger entrance animations
    setTimeout(() => {
      document.dispatchEvent(new CustomEvent('fh:loadComplete'));
    }, 500);
  };

  // Public API
  return { init, hide };
})();

// ===== Header/Navbar Controller =====
ForestHaven.Header = (() => {
  let header = null;
  let lastScrollY = 0;
  let ticking = false;

  const init = () => {
    header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', onScroll, { passive: true });
    handleMobileMenu();
    handleSearchToggle();
  };

  const onScroll = () => {
    lastScrollY = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  };

  const updateHeader = () => {
    const scrolled = lastScrollY > 50;
    const hidden = lastScrollY > 200 && lastScrollY > header.offsetHeight;

    header.classList.toggle('header--scrolled', scrolled);
    header.classList.toggle('header--hidden', hidden && !ForestHaven.Header.isMenuOpen());

    ticking = false;
  };

  const handleMobileMenu = () => {
    const toggle = header.querySelector('.nav-toggle');
    const menu = header.querySelector('.nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !isOpen);
      menu.classList.toggle('nav-menu--open');
      header.classList.toggle('header--menu-open');
      document.body.classList.toggle('menu-open');
    });

    // Close on link click
    menu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => closeMenu());
    });

    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && ForestHaven.Header.isMenuOpen()) closeMenu();
    });
  };

  const isMenuOpen = () => header?.classList.contains('header--menu-open');

  const closeMenu = () => {
    const toggle = header?.querySelector('.nav-toggle');
    const menu = header?.querySelector('.nav-menu');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    menu?.classList.remove('nav-menu--open');
    header?.classList.remove('header--menu-open');
    document.body.classList.remove('menu-open');
  };

  const handleSearchToggle = () => {
    const toggle = header.querySelector('.nav-search-toggle');
    const search = header.querySelector('.nav-search');
    if (!toggle || !search) return;

    toggle.addEventListener('click', () => {
      search.classList.toggle('nav-search--open');
      if (search.classList.contains('nav-search--open')) {
        setTimeout(() => search.querySelector('input')?.focus(), 100);
      }
    });

    document.addEventListener('click', (e) => {
      if (!search.contains(e.target) && !toggle.contains(e.target)) {
        search.classList.remove('nav-search--open');
      }
    });
  };

  return { init, isMenuOpen, closeMenu };
})();

// ===== Footer Year Update =====
ForestHaven.Footer = (() => {
  const init = () => {
    const yearEl = document.querySelector('.footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  };
  return { init };
})();

// ===== Scroll Progress Bar =====
ForestHaven.ScrollProgress = (() => {
  let bar = null;
  let ticking = false;

  const init = () => {
    bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', onScroll, { passive: true });
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    bar.style.transform = `scaleX(${ForestHaven.utils.clamp(progress, 0, 1)})`;
    ticking = false;
  };

  return { init };
})();

// ===== Intersection Observer for Reveal Animations =====
ForestHaven.RevealObserver = (() => {
  let observer = null;
  const defaultOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  };

  const init = (options = {}) => {
    if (!ForestHaven.config.enableAnimations) {
      // Reveal all immediately if animations disabled
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('reveal--active'));
      document.querySelectorAll('.img-reveal').forEach(el => el.classList.add('img-reveal--active'));
      document.querySelectorAll('.text-reveal > *').forEach(el => {
        el.style.opacity = 1;
        el.style.transform = 'none';
      });
      return;
    }

    observer = new IntersectionObserver(handleIntersect, { ...defaultOptions, ...options });
    observeElements();
  };

  const handleIntersect = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--active');
        if (entry.target.classList.contains('img-reveal')) {
          entry.target.classList.add('img-reveal--active');
        }
        // Stagger children
        const children = entry.target.querySelectorAll('.stagger > *');
        children.forEach((child, i) => {
          child.style.transitionDelay = `${i * 100}ms`;
        });
        observer.unobserve(entry.target);
      }
    });
  };

  const observeElements = () => {
    document.querySelectorAll('.reveal, .img-reveal').forEach(el => observer?.observe(el));
  };

  const refresh = () => {
    observeElements();
  };

  return { init, refresh };
})();

// ===== Initialize Everything on DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
  // Prevent scroll during loading
  document.body.classList.add('loading');
  document.body.style.overflow = 'hidden';

  // Initialize core systems
  ForestHaven.LoadingScreen.init();
  ForestHaven.Header.init();
  ForestHaven.Footer.init();
  ForestHaven.ScrollProgress.init();
  ForestHaven.RevealObserver.init();

  // Initialize page-specific modules (defined in page scripts)
  if (typeof ForestHaven.Hero !== 'undefined') ForestHaven.Hero.init();
  if (typeof ForestHaven.Menu !== 'undefined') ForestHaven.Menu.init();
  if (typeof ForestHaven.News !== 'undefined') ForestHaven.News.init();
  if (typeof ForestHaven.Contact !== 'undefined') ForestHaven.Contact.init();
  if (typeof ForestHaven.About !== 'undefined') ForestHaven.About.init();

  // Initialize GSAP/Lenis/Cursor (from animation.js)
  if (typeof ForestHaven.Animations !== 'undefined') ForestHaven.Animations.init();

  console.log('🌿 Forest Haven Cafe — Initialized');
});

// ===== Handle Page Visibility (Pause animations when tab hidden) =====
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    document.body.classList.add('tab-hidden');
  } else {
    document.body.classList.remove('tab-hidden');
    // Refresh observers in case content changed
    ForestHaven.RevealObserver?.refresh();
  }
});