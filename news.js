document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu elements
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
      
      const menuIcon = mobileMenuBtn.querySelector('.material-symbols-outlined');
      if (menuIcon) {
        menuIcon.textContent = mobileMenu.classList.contains('hidden') ? 'menu' : 'close';
      }
    });
  }

  // News listing rendering
  const searchInput = document.getElementById('news-search');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const articlesGrid = document.getElementById('articles-grid');
  const emptyState = document.getElementById('empty-state');

  let activeCategory = 'All';
  let searchQuery = '';

  function renderArticles() {
    if (!articlesGrid) return;
    
    // Clear articles grid using safe DOM clearing method
    articlesGrid.replaceChildren();

    // Filter newsData based on active category and search query
    const filteredNews = newsData.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery) || 
                            item.excerpt.toLowerCase().includes(searchQuery) ||
                            item.category.toLowerCase().includes(searchQuery);
      return matchesCategory && matchesSearch;
    });

    if (filteredNews.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    filteredNews.forEach(item => {
      // Create article link container
      const linkCard = document.createElement('a');
      linkCard.href = `news-details.html?id=${item.id}`;
      linkCard.className = 'group cursor-pointer block bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-outline-variant card-lift';

      // Create image wrapper
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'overflow-hidden relative aspect-[4/3] bg-surface-container-low';

      // Image element
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title;
      img.loading = 'lazy';
      img.className = 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500';
      imageWrapper.appendChild(img);

      // Category badge
      const badge = document.createElement('div');
      badge.className = 'absolute top-4 left-4 bg-academic-gold/90 backdrop-blur-sm text-white text-[11px] font-label-md uppercase tracking-wider py-1 px-3.5 rounded-lg shadow-md border border-white/20';
      badge.textContent = item.category;
      imageWrapper.appendChild(badge);

      linkCard.appendChild(imageWrapper);

      // Info container
      const infoContainer = document.createElement('div');
      infoContainer.className = 'p-6';

      // Date wrapper
      const dateWrapper = document.createElement('div');
      dateWrapper.className = 'flex items-center gap-2 text-[11px] font-semibold text-on-surface-variant mb-3 uppercase tracking-wider';
      
      const calendarIcon = document.createElement('span');
      calendarIcon.className = 'material-symbols-outlined text-base text-heritage-red';
      calendarIcon.textContent = 'calendar_today';
      dateWrapper.appendChild(calendarIcon);

      const dateText = document.createElement('span');
      dateText.textContent = item.date;
      dateWrapper.appendChild(dateText);

      infoContainer.appendChild(dateWrapper);

      // Title
      const title = document.createElement('h3');
      title.className = 'font-headline-lg text-on-surface mb-2 group-hover:text-heritage-red transition-colors leading-snug line-clamp-2';
      title.textContent = item.title;
      infoContainer.appendChild(title);

      // Excerpt
      const excerpt = document.createElement('p');
      excerpt.className = 'font-body-md text-on-surface-variant leading-relaxed line-clamp-3 mb-4';
      excerpt.textContent = item.excerpt;
      infoContainer.appendChild(excerpt);

      // Read More Link row
      const readMoreRow = document.createElement('div');
      readMoreRow.className = 'flex items-center gap-1.5 font-label-md text-heritage-red group-hover:text-primary transition-colors uppercase tracking-wider';
      
      const readMoreText = document.createElement('span');
      readMoreText.textContent = 'Read Full Article';
      readMoreRow.appendChild(readMoreText);

      const arrowIcon = document.createElement('span');
      arrowIcon.className = 'material-symbols-outlined text-sm group-hover:translate-x-1.5 transition-transform';
      arrowIcon.textContent = 'arrow_forward';
      readMoreRow.appendChild(arrowIcon);

      infoContainer.appendChild(readMoreRow);
      linkCard.appendChild(infoContainer);

      articlesGrid.appendChild(linkCard);
    });
  }

  // Handle Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderArticles();
    });
  }

  // Handle Category Filters
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active classes from all buttons
      filterButtons.forEach(b => {
        b.className = 'filter-btn px-6 py-2.5 rounded-lg font-label-md uppercase tracking-wider transition-all bg-surface text-on-surface-variant hover:bg-surface-container-high border border-outline-variant';
      });

      // Add active classes to current button
      btn.className = 'filter-btn px-6 py-2.5 rounded-lg font-label-md uppercase tracking-wider transition-all bg-heritage-red text-white shadow-md shadow-heritage-red/10 border border-transparent';

      activeCategory = btn.getAttribute('data-category');
      renderArticles();
    });
  });

  // Initial render
  renderArticles();
});
