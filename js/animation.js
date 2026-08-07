/* js/animation.js */
// ===== GSAP Complex Animations =====
document.addEventListener('DOMContentLoaded', () => {
  // Wait for GSAP to be ready
  const waitForGSAP = setInterval(() => {
    if (window.ForestHaven?.gsap && window.ForestHaven?.lenis) {
      clearInterval(waitForGSAP);
      initHeroAnimations();
      initParallaxAnimations();
      initFloatingElements();
      initTextReveal();
      initImageReveal();
      initCounterAnimations();
      initMarquee();
    }
  }, 50);
});

function initHeroAnimations() {
  const { gsap, lenis } = window.ForestHaven;
  const hero = document.querySelector('.hero');
  if (!hero) return;

  // Floating Leaves (CSS handles animation, GSAP for initial position)
  const leaves = hero.querySelectorAll('.hero-leaf');
  leaves.forEach((leaf, i) => {
    gsap.set(leaf, {
      x: gsap.utils.random(-50, 50),
      y: gsap.utils.random(-50, 50),
      rotation: gsap.utils.random(-180, 180),
      scale: gsap.utils.random(0.8, 1.2)
    });
  });

  // Fog layers parallax
  const fog = hero.querySelector('.hero-fog');
  if (fog) {
    gsap.to(fog, {
      xPercent: -10,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        scroller: document.body,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  // Light rays pulse on scroll
  const rays = hero.querySelector('.hero-light-rays');
  if (rays) {
    gsap.to(rays, {
      scale: 1.2,
      opacity: 0.2,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        scroller: document.body,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  // Video play/pause on visibility
  const video = hero.querySelector('video');
  if (video) {
    ScrollTrigger.create({
      trigger: hero,
      scroller: document.body,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: self => self.isActive ? video.play().catch(()=>{}) : video.pause()
    });
  }
}

function initParallaxAnimations() {
  const { gsap } = window.ForestHaven;
  
  document.querySelectorAll('[data-parallax]').forEach(layer => {
    const speed = parseFloat(layer.dataset.parallax) || 0.3;
    const direction = layer.dataset.parallaxDir || 'vertical';
    
    gsap.to(layer, {
      yPercent: direction === 'vertical' ? -100 * speed : 0,
      xPercent: direction === 'horizontal' ? -100 * speed : 0,
      ease: 'none',
      scrollTrigger: {
        trigger: layer.closest('section') || layer.parentElement,
        scroller: document.body,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });
  });
  
  // Image parallax within cards
  document.querySelectorAll('.card-media img, .news-media img, .atmosphere-item img').forEach(img => {
    gsap.to(img, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: img.closest('.card, .news-card, .atmosphere-item'),
        scroller: document.body,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });
  });
}

function initFloatingElements() {
  const { gsap } = window.ForestHaven;
  
  // Generate floating leaves in sections
  document.querySelectorAll('[data-floating-leaves]').forEach(container => {
    const count = parseInt(container.dataset.floatingLeaves) || 8;
    for (let i = 0; i < count; i++) {
      const leaf = document.createElement('div');
      leaf.className = 'float-element float-leaf';
      leaf.style.cssText = `
        width: ${gsap.utils.random(20, 60)}px;
        height: auto;
        left: ${gsap.utils.random(0, 100)}%;
        top: ${gsap.utils.random(0, 100)}%;
        opacity: ${gsap.utils.random(0.1, 0.3)};
        background-image: url('assets/icons/leaf-${gsap.utils.random(1, 3)}.svg');
        background-size: contain;
        background-repeat: no-repeat;
        animation-delay: ${gsap.utils.random(0, 20)}s;
        animation-duration: ${gsap.utils.random(15, 30)}s;
      `;
      container.appendChild(leaf);
    }
  });
  
  // Floating particles (dust/motes)
  document.querySelectorAll('[data-floating-particles]').forEach(container => {
    const count = parseInt(container.dataset.floatingParticles) || 20;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'float-element float-particle';
      const size = gsap.utils.random(2, 6);
      particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: var(--color-accent-gold);
        left: ${gsap.utils.random(0, 100)}%;
        top: ${gsap.utils.random(0, 100)}%;
        opacity: ${gsap.utils.random(0.1, 0.4)};
        animation-delay: ${gsap.utils.random(0, 15)}s;
        animation-duration: ${gsap.utils.random(10, 20)}s;
      `;
      container.appendChild(particle);
    }
  });
}

function initTextReveal() {
  const { gsap } = window.ForestHaven;
  
  // SplitText alternative using native JS
  document.querySelectorAll('[data-text-reveal]').forEach(el => {
    const text = el.textContent.trim();
    const tag = el.dataset.textRevealTag || 'span';
    const splitBy = el.dataset.textRevealSplit || 'words'; // words, chars, lines
    
    let html = '';
    if (splitBy === 'words') {
      const words = text.split(' ');
      html = words.map((w, i) => `<${tag} class="word" style="transition-delay: ${i * 0.05}s">${w}</${tag}>`).join(' ');
    } else if (splitBy === 'chars') {
      html = text.split('').map((c, i) => `<${tag} class="char" style="transition-delay: ${i * 0.02}s">${c === ' ' ? '&nbsp;' : c}</${tag}>`).join('');
    } else if (splitBy === 'lines') {
      // Requires fixed width, skip for now
      html = text;
    }
    el.innerHTML = html;
    el.style.opacity = 1;
    
    ScrollTrigger.create({
      trigger: el,
      scroller: document.body,
      start: 'top 85%',
      onEnter: () => el.querySelectorAll('.word, .char').forEach(n => n.style.transform = 'translateY(0)'),
      once: true
    });
  });
}

function initImageReveal() {
  const { gsap } = window.ForestHaven;
  
  document.querySelectorAll('.img-reveal').forEach(wrapper => {
    const img = wrapper.querySelector('img');
    if (!img) return;
    
    gsap.set(wrapper, { overflow: 'hidden' });
    gsap.set(img, { scale: 1.15 });
    
    ScrollTrigger.create({
      trigger: wrapper,
      scroller: document.body,
      start: 'top 85%',
      onEnter: () => {
        wrapper.classList.add('revealed');
        gsap.to(img, { scale: 1, duration: 1.6, ease: 'expo.out' });
      },
      once: true
    });
  });
}

function initCounterAnimations() {
  const { gsap } = window.ForestHaven;
  
  document.querySelectorAll('[data-counter]').forEach(el => {
    const target = parseFloat(el.dataset.counter);
    const suffix = el.dataset.counterSuffix || '';
    const decimals = parseInt(el.dataset.counterDecimals) || 0;
    const duration = parseFloat(el.dataset.counterDuration) || 2;
    
    ScrollTrigger.create({
      trigger: el,
      scroller: document.body,
      start: 'top 90%',
      onEnter: () => {
        gsap.fromTo(el, 
          { textContent: 0 },
          { 
            textContent: target,
            duration: duration,
            ease: 'expo.out',
            snap: { textContent: decimals > 0 ? 0.1 : 1 },
            onUpdate: function() { el.textContent = this.targets()[0].textContent.toFixed(decimals) + suffix; },
            onComplete: () => { el.textContent = target.toFixed(decimals) + suffix; }
          }
        );
      },
      once: true
    });
  });
}

function initMarquee() {
  const { gsap } = window.ForestHaven;
  
  document.querySelectorAll('.marquee').forEach(marquee => {
    const content = marquee.querySelector('.marquee-content');
    if (!content) return;
    
    // Duplicate content for seamless loop
    const clone = content.cloneNode(true);
    marquee.appendChild(clone);
    
    const width = content.scrollWidth;
    const speed = parseFloat(marquee.dataset.speed) || 50; // pixels per second
    const duration = width / speed;
    const reverse = marquee.classList.contains('marquee-reverse');
    
    gsap.to(content, {
      xPercent: reverse ? 100 : -100,
      ease: 'none',
      duration: duration,
      repeat: -1
    });
    
    gsap.to(clone, {
      xPercent: reverse ? 100 : -100,
      ease: 'none',
      duration: duration,
      repeat: -1
    });
    
    // Pause on hover
    marquee.addEventListener('mouseenter', () => { gsap.to([content, clone], { timeScale: 0, duration: 0.5 }); });
    marquee.addEventListener('mouseleave', () => { gsap.to([content, clone], { timeScale: 1, duration: 0.5 }); });
  });
}