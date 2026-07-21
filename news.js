document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu elements
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      if (isExpanded) {
        mobileMenu.classList.add('hidden');
      } else {
        mobileMenu.classList.remove('hidden');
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
      linkCard.href = `/news-details.html?id=${item.id}`;
      linkCard.className = 'group cursor-pointer block bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100';

      // Create image wrapper
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'overflow-hidden relative aspect-[4/3] bg-slate-100';

      // Image element
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title;
      img.loading = 'lazy';
      img.className = 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500';
      imageWrapper.appendChild(img);

      // Category badge
      const badge = document.createElement('div');
      badge.className = 'absolute top-4 left-4 bg-iloko-yellow text-iloko-red text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-sm';
      badge.textContent = item.category;
      imageWrapper.appendChild(badge);

      linkCard.appendChild(imageWrapper);

      // Info container
      const infoContainer = document.createElement('div');
      infoContainer.className = 'p-6';

      // Date wrapper
      const dateWrapper = document.createElement('div');
      dateWrapper.className = 'flex items-center gap-2 text-xs text-slate-500 mb-3 font-medium';
      
      const calendarIcon = document.createElement('i');
      calendarIcon.setAttribute('data-lucide', 'calendar');
      calendarIcon.className = 'w-4 h-4 text-iloko-red';
      dateWrapper.appendChild(calendarIcon);

      const dateText = document.createElement('span');
      dateText.textContent = item.date;
      dateWrapper.appendChild(dateText);

      infoContainer.appendChild(dateWrapper);

      // Title
      const title = document.createElement('h3');
      title.className = 'text-xl font-bold font-serif text-slate-900 mb-2 group-hover:text-iloko-green transition-colors leading-snug line-clamp-2';
      title.textContent = item.title;
      infoContainer.appendChild(title);

      // Excerpt
      const excerpt = document.createElement('p');
      excerpt.className = 'text-slate-600 text-sm leading-relaxed line-clamp-3 mb-4';
      excerpt.textContent = item.excerpt;
      infoContainer.appendChild(excerpt);

      // Read More Link row
      const readMoreRow = document.createElement('div');
      readMoreRow.className = 'flex items-center gap-1.5 text-xs font-bold text-iloko-red group-hover:text-iloko-green transition-colors uppercase tracking-wider';
      
      const readMoreText = document.createElement('span');
      readMoreText.textContent = 'Read Full Article';
      readMoreRow.appendChild(readMoreText);

      const arrowIcon = document.createElement('i');
      arrowIcon.setAttribute('data-lucide', 'arrow-right');
      arrowIcon.className = 'w-4 h-4';
      readMoreRow.appendChild(arrowIcon);

      infoContainer.appendChild(readMoreRow);
      linkCard.appendChild(infoContainer);

      articlesGrid.appendChild(linkCard);
    });

    // Reinitialize Lucide icons on newly created nodes
    if (window.lucide) {
      window.lucide.createIcons();
    }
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
        b.classList.remove('bg-iloko-red', 'text-white', 'shadow-md', 'shadow-iloko-red/10', 'border-transparent');
        b.classList.add('bg-white', 'text-slate-600', 'hover:bg-slate-100', 'border-slate-200');
      });

      // Add active classes to current button
      btn.classList.add('bg-iloko-red', 'text-white', 'shadow-md', 'shadow-iloko-red/10', 'border-transparent');
      btn.classList.remove('bg-white', 'text-slate-600', 'hover:bg-slate-100', 'border-slate-200');

      activeCategory = btn.getAttribute('data-category');
      renderArticles();
    });
  });

  // Initial render
  renderArticles();
  
  // Render Lucide icons for static markup
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
