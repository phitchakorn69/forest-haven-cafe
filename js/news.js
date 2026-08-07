/* js/news.js */
// ===== News Page: Load More, Category Filter =====
document.addEventListener('DOMContentLoaded', () => {
  initNewsPage();
});

function initNewsPage() {
  const grid = document.querySelector('.news-full-grid');
  if (!grid) return;
  
  const cards = Array.from(grid.querySelectorAll('.news-full-card'));
  const categoryBtns = document.querySelectorAll('.news-category-btn');
  const loadMoreBtn = document.querySelector('#news-load-more');
  const newsletterForm = document.querySelector('#newsletter-form');
  
  let currentCategory = 'all';
  let visibleCount = 9;
  const ITEMS_PER_LOAD = 6;
  let filteredCards = [...cards];
  
  // Category Filter
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      visibleCount = ITEMS_PER_LOAD * 1.5;
      filterNews();
    });
  });
  
  // Load More
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleCount += ITEMS_PER_LOAD;
      updateVisibility();
      loadMoreBtn.style.display = visibleCount >= filteredCards.length ? 'none' : 'inline-flex';
      animateNewCards();
    });
  }
  
  // Newsletter Form
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = newsletterForm.querySelector('button[type="submit"]');
      const input = newsletterForm.querySelector('input[type="email"]');
      const originalText = btn.innerHTML;
      
      btn.disabled = true;
      btn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i> กำลังสมัคร...';
      lucide.createIcons();
      
      // Simulate API call
      await new Promise(r => setTimeout(r, 1500));
      
      btn.innerHTML = '<i data-lucide="check"></i> สมัครสำเร็จ!';
      lucide.createIcons();
      input.value = '';
      
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalText;
        lucide.createIcons();
      }, 3000);
    });
  }
  
  function filterNews() {
    filteredCards = cards.filter(card => 
      currentCategory === 'all' || card.dataset.category === currentCategory
    );
    
    filteredCards.forEach((card, i) => card.style.order = i);
    updateVisibility();
    animateNewCards();
  }
  
  function updateVisibility() {
    filteredCards.forEach((card, i) => {
      card.style.display = i < visibleCount ? '' : 'none';
    });
  }
  
  function animateNewCards() {
    const { gsap } = window.ForestHaven || {};
    if (!gsap) return;
    
    filteredCards.slice(0, visibleCount).forEach((card, i) => {
      if (card.style.display !== 'none') {
        gsap.fromTo(card, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: i * 0.05, ease: 'expo.out' });
      }
    });
  }
  
  // Initial animation
  animateNewCards();
}