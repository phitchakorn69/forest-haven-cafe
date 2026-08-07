/* js/scroll.js */
// ===== Section-Specific Scroll Animations =====
document.addEventListener('DOMContentLoaded', () => {
  const waitForGSAP = setInterval(() => {
    if (window.ForestHaven?.gsap) {
      clearInterval(waitForGSAP);
      initSectionAnimations();
    }
  }, 50);
});

function initSectionAnimations() {
  const { gsap } = window.ForestHaven;
  
  // ===== Featured Menu Stagger =====
  gsap.utils.toArray('.menu-grid .card').forEach((card, i) => {
    gsap.from(card, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: card,
        scroller: document.body,
        start: 'top 85%',
        toggleClass: { targets: card, className: 'visible' }
      }
    });
  });
  
  // ===== Reviews Slider Init (Handled by Swiper in main.js) =====
  // But we can animate cards on init
  gsap.utils.toArray('.review-card').forEach((card, i) => {
    gsap.from(card, {
      y: 40,
      opacity: 0,
      duration: 0.6,
      delay: i * 0.1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.reviews-swiper',
        scroller: document.body,
        start: 'top 80%',
      }
    });
  });
  
  // ===== Atmosphere Grid =====
  gsap.utils.toArray('.atmosphere-item').forEach((item, i) => {
    gsap.from(item, {
      y: 50,
      opacity: 0,
      duration: 0.9,
      delay: i * 0.08,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.atmosphere-grid',
        scroller: document.body,
        start: 'top 80%',
      }
    });
    
    // Caption animation on hover (CSS handles, but we can enhance)
    const caption = item.querySelector('.atmosphere-caption');
    if (caption) {
      item.addEventListener('mouseenter', () => gsap.to(caption, { y: 0, opacity: 1, duration: 0.4, ease: 'expo.out' }));
      item.addEventListener('mouseleave', () => gsap.to(caption, { y: 20, opacity: 0, duration: 0.3, ease: 'expo.in' }));
    }
  });
  
  // ===== News Cards =====
  gsap.utils.toArray('.news-card').forEach((card, i) => {
    gsap.from(card, {
      y: 50,
      opacity: 0,
      duration: 0.7,
      delay: i * 0.1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.news-grid',
        scroller: document.body,
        start: 'top 80%',
      }
    });
  });
  
  // ===== Instagram Feed =====
  gsap.utils.toArray('.instagram-item').forEach((item, i) => {
    gsap.from(item, {
      scale: 0.9,
      opacity: 0,
      duration: 0.6,
      delay: i * 0.05,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.instagram-feed',
        scroller: document.body,
        start: 'top 85%',
      }
    });
  });
  
  // ===== Footer Reveal =====
  gsap.from('.footer-brand', { y: 40, opacity: 0, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: '.footer', scroller: document.body, start: 'top 90%' } });
  gsap.from('.footer-nav', { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.footer', scroller: document.body, start: 'top 90%' } });
  gsap.from('.footer-newsletter', { y: 40, opacity: 0, duration: 0.8, delay: 0.3, ease: 'expo.out', scrollTrigger: { trigger: '.footer', scroller: document.body, start: 'top 90%' } });
  
  // ===== Page Hero (Inner Pages) =====
  const pageHero = document.querySelector('.page-hero');
  if (pageHero) {
    gsap.from('.page-hero-tag', { y: 30, opacity: 0, duration: 0.8, ease: 'expo.out' });
    gsap.from('.page-hero-title', { y: 40, opacity: 0, duration: 1, delay: 0.1, ease: 'expo.out' });
    gsap.from('.page-hero-desc', { y: 30, opacity: 0, duration: 0.8, delay: 0.2, ease: 'expo.out' });
    gsap.from('.page-hero-breadcrumb', { y: 20, opacity: 0, duration: 0.6, delay: 0.3, ease: 'expo.out' });
    
    // Parallax background
    const bg = pageHero.querySelector('.page-hero-bg img');
    if (bg) {
      gsap.to(bg, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: pageHero,
          scroller: document.body,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    }
  }
  
  // ===== Stats Counter Section =====
  gsap.utils.toArray('.stat-item').forEach(item => {
    const counter = item.querySelector('[data-counter]');
    if (counter) return; // Handled by animation.js
    
    gsap.from(item, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'expo.out',
      scrollTrigger: { trigger: item, scroller: document.body, start: 'top 85%' }
    });
  });
  
  // ===== Team / About Cards =====
  gsap.utils.toArray('.team-card, .value-card, .process-step').forEach((card, i) => {
    gsap.from(card, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      delay: i * 0.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: card.closest('.grid, .row, section'), scroller: document.body, start: 'top 80%' }
    });
  });
  
  // ===== Contact Form =====
  gsap.from('.contact-form .form-group', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: 'expo.out',
    scrollTrigger: { trigger: '.contact-form', scroller: document.body, start: 'top 85%' }
  });
  
  gsap.from('.contact-info .info-card', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'expo.out',
    scrollTrigger: { trigger: '.contact-info', scroller: document.body, start: 'top 85%' }
  });
  
  // ===== FAQ Accordion =====
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', !expanded);
      const content = trigger.nextElementSibling;
      if (!expanded) {
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = 0;
      }
    });
  });
}