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

  // Get article ID from URL search params
  const urlParams = new URLSearchParams(window.location.search);
  const articleId = urlParams.get('id');

  const mainView = document.getElementById('main-view');
  const notFoundView = document.getElementById('not-found-view');

  const article = newsData.find(item => item.id === articleId);

  if (!article) {
    // Show Not Found View
    if (mainView) mainView.classList.add('hidden');
    if (notFoundView) notFoundView.classList.remove('hidden');
    document.title = 'News & Events | Iloko Model College';
    
    // Render Lucide icons for not-found page
    if (window.lucide) {
      window.lucide.createIcons();
    }
    return;
  }

  // Set page title
  document.title = `${article.title} | Iloko Model College`;

  // Render article details
  const breadcrumbCategory = document.getElementById('breadcrumb-category');
  const articleCategory = document.getElementById('article-category');
  const articleTitle = document.getElementById('article-title');
  const articleImage = document.getElementById('article-image');
  const articleDate = document.getElementById('article-date');
  const articleAuthor = document.getElementById('article-author');
  const articleContent = document.getElementById('article-content');

  if (breadcrumbCategory) breadcrumbCategory.textContent = article.category;
  if (articleCategory) articleCategory.textContent = article.category;
  if (articleTitle) articleTitle.textContent = article.title;
  
  if (articleImage) {
    articleImage.src = article.image;
    articleImage.alt = article.title;
  }

  if (articleDate) articleDate.textContent = article.date;
  if (articleAuthor) articleAuthor.textContent = article.author || 'School Administration';

  // Render content paragraphs safely
  if (articleContent) {
    articleContent.replaceChildren();

    article.content.forEach((paragraph, index) => {
      // Dynamic design decoration: Render the third paragraph of "math-champion-osun" as a blockquote
      if (index === 2 && article.id === 'math-champion-osun') {
        const quoteDiv = document.createElement('div');
        quoteDiv.className = 'my-10 p-6 bg-slate-50 border-l-4 border-iloko-red rounded-r-2xl italic text-slate-700 text-lg md:text-xl font-serif relative';

        const quoteChar = document.createElement('span');
        quoteChar.className = 'absolute -top-4 left-4 text-6xl text-slate-200 font-serif leading-none select-none';
        quoteChar.textContent = '“';
        quoteDiv.appendChild(quoteChar);

        const quoteText = document.createElement('p');
        quoteText.className = 'relative z-10 leading-relaxed';
        quoteText.textContent = paragraph;
        quoteDiv.appendChild(quoteText);

        articleContent.appendChild(quoteDiv);
      } else {
        const p = document.createElement('p');
        p.className = 'text-slate-700 text-lg leading-relaxed mb-6 font-normal';
        p.textContent = paragraph;
        articleContent.appendChild(p);
      }
    });
  }

  // Setup Social Sharing links
  const shareUrl = window.location.href;
  const shareFacebook = document.getElementById('share-facebook');
  const shareTwitter = document.getElementById('share-twitter');
  const shareLinkedin = document.getElementById('share-linkedin');
  const shareCopyBtn = document.getElementById('share-copy-btn');

  if (shareFacebook) {
    shareFacebook.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  }
  if (shareTwitter) {
    shareTwitter.href = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`;
  }
  if (shareLinkedin) {
    shareLinkedin.href = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(article.title)}`;
  }

  if (shareCopyBtn) {
    shareCopyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(shareUrl).then(() => {
        // Toggle icon visual feedback safely without alert
        const linkIcon = shareCopyBtn.querySelector('i');
        if (linkIcon) {
          linkIcon.setAttribute('data-lucide', 'check');
          if (window.lucide) window.lucide.createIcons();
          
          setTimeout(() => {
            linkIcon.setAttribute('data-lucide', 'link-2');
            if (window.lucide) window.lucide.createIcons();
          }, 2000);
        }
      });
    });
  }

  // Render Sidebar (Other Latest News)
  const sidebarNews = document.getElementById('sidebar-news');
  if (sidebarNews) {
    sidebarNews.replaceChildren();

    const otherArticles = newsData.filter(item => item.id !== article.id);

    otherArticles.forEach(item => {
      const sideCard = document.createElement('a');
      sideCard.href = `/news-details.html?id=${item.id}`;
      sideCard.className = 'flex gap-4 group cursor-pointer';

      // Image thumbnail
      const thumb = document.createElement('div');
      thumb.className = 'w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 relative bg-slate-100';

      const thumbImg = document.createElement('img');
      thumbImg.src = item.image;
      thumbImg.alt = item.title;
      thumbImg.className = 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500';
      thumb.appendChild(thumbImg);
      sideCard.appendChild(thumb);

      // Title & category details
      const details = document.createElement('div');
      details.className = 'flex flex-col justify-center';

      const catSpan = document.createElement('span');
      catSpan.className = 'text-[10px] font-bold text-iloko-green uppercase tracking-wider mb-1';
      catSpan.textContent = item.category;
      details.appendChild(catSpan);

      const titleH4 = document.createElement('h4');
      titleH4.className = 'text-sm font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-iloko-red transition-colors';
      titleH4.textContent = item.title;
      details.appendChild(titleH4);

      const dateSpan = document.createElement('span');
      dateSpan.className = 'text-[11px] text-slate-500 mt-1 flex items-center gap-1';
      
      const calendarIcon = document.createElement('i');
      calendarIcon.setAttribute('data-lucide', 'calendar');
      calendarIcon.className = 'w-3 h-3';
      dateSpan.appendChild(calendarIcon);

      const dateVal = document.createTextNode(` ${item.date}`);
      dateSpan.appendChild(dateVal);
      
      details.appendChild(dateSpan);
      sideCard.appendChild(details);

      sidebarNews.appendChild(sideCard);
    });
  }

  // Render Lucide icons for elements created dynamically
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
