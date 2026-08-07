/* js/menu.js */
// ===== Menu Page: Filter, Search, Sort, Pagination =====
document.addEventListener('DOMContentLoaded', () => {
  initMenuPage();
});

function initMenuPage() {
  const grid = document.querySelector('.menu-full-grid');
  if (!grid) return; // Not menu page
  
  const cards = Array.from(grid.querySelectorAll('.menu-card'));
  const searchInput = document.querySelector('#menu-search');
  const categoryFilter = document.querySelector('#menu-category');
  const sortSelect = document.querySelector('#menu-sort');
  const loadMoreBtn = document.querySelector('#menu-load-more');
  const resultsCount = document.querySelector('#menu-results-count');
  const noResults = document.querySelector('#menu-no-results');
  
  let currentCategory = 'all';
  let currentSearch = '';
  let currentSort = 'default';
  let visibleCount = 12;
  const ITEMS_PER_LOAD = 6;
  let filteredCards = [...cards];
  
  // Init
  updateVisibility();
  updateCount();
  
  // Search
  if (searchInput) {
    let searchTimer;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        currentSearch = e.target.value.toLowerCase().trim();
        visibleCount = ITEMS_PER_LOAD * 2;
        filterAndSort();
      }, 300);
    });
  }
  
  // Category Filter
  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      currentCategory = e.target.value;
      visibleCount = ITEMS_PER_LOAD * 2;
      filterAndSort();
    });
  }
  
  // Sort
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      filterAndSort();
    });
  }
  
  // Load More
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleCount += ITEMS_PER_LOAD;
      updateVisibility();
      loadMoreBtn.style.display = visibleCount >= filteredCards.length ? 'none' : 'inline-flex';
    });
  }
  
  function filterAndSort() {
    // Filter
    filteredCards = cards.filter(card => {
      const catMatch = currentCategory === 'all' || card.dataset.category === currentCategory;
      const searchMatch = !currentSearch || 
        card.dataset.name.toLowerCase().includes(currentSearch) ||
        card.dataset.desc.toLowerCase().includes(currentSearch) ||
        card.dataset.tags.toLowerCase().includes(currentSearch);
      return catMatch && searchMatch;
    });
    
    // Sort
    filteredCards.sort((a, b) => {
      const priceA = parseFloat(a.dataset.price);
      const priceB = parseFloat(b.dataset.price);
      const nameA = a.dataset.name;
      const nameB = b.dataset.name;
      const isBestsellerA = a.dataset.bestseller === 'true';
      const isBestsellerB = b.dataset.bestseller === 'true';
      const isNewA = a.dataset.new === 'true';
      const isNewB = b.dataset.new === 'true';
      
      switch (currentSort) {
        case 'price-asc': return priceA - priceB;
        case 'price-desc': return priceB - priceA;
        case 'name-asc': return nameA.localeCompare(nameB, 'th');
        case 'name-desc': return nameB.localeCompare(nameA, 'th');
        case 'bestseller': return (isBestsellerB ? 1 : 0) - (isBestsellerA ? 1 : 0);
        case 'newest': return (isNewB ? 1 : 0) - (isNewA ? 1 : 0);
        default: return 0; // Default order (data-index)
      }
    });
    
    // Re-append in new order
    filteredCards.forEach((card, i) => {
      card.style.order = i;
      card.dataset.index = i;
    });
    
    updateVisibility();
    updateCount();
    
    // Show/hide load more
    if (loadMoreBtn) loadMoreBtn.style.display = visibleCount >= filteredCards.length ? 'none' : 'inline-flex';
    
    // Animate
    animateCards();
  }
  
  function updateVisibility() {
    filteredCards.forEach((card, i) => {
      const shouldShow = i < visibleCount;
      card.style.display = shouldShow ? '' : 'none';
      card.classList.toggle('visible', shouldShow);
    });
    noResults?.classList.toggle('hidden', filteredCards.length > 0);
  }
  
  function updateCount() {
    if (resultsCount) {
      const showing = Math.min(visibleCount, filteredCards.length);
      resultsCount.textContent = `แสดง ${showing} จาก ${filteredCards.length} รายการ`;
    }
  }
  
  function animateCards() {
    const { gsap } = window.ForestHaven || {};
    if (!gsap) return;
    
    filteredCards.slice(0, visibleCount).forEach((card, i) => {
      gsap.fromTo(card, 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5, delay: i * 0.05, ease: 'expo.out', clearProps: 'all' }
      );
    });
  }
  
  // Badge hover effects
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const badges = card.querySelectorAll('.badge');
      badges.forEach((b, i) => gsap.to(b, { y: -8, opacity: 1, duration: 0.3, delay: i * 0.05, ease: 'back.out(1.5)' }));
    });
    card.addEventListener('mouseleave', () => {
      const badges = card.querySelectorAll('.badge');
      badges.forEach(b => gsap.to(b, { y: 0, opacity: 1, duration: 0.3, ease: 'expo.out' }));
    });
  });
  
  // Keyboard navigation for filter
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput?.blur();
      categoryFilter?.blur();
      sortSelect?.blur();
    }
  });
}