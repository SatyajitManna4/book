/**
 * Uniself Book & Magazine Marketplace - Wishlist Manager
 * Senior UI/UX Frontend Implementation
 */
document.addEventListener('DOMContentLoaded', () => {
  const LOCAL_STORAGE_KEY = 'uniself_wishlist';

  // Load wishlist from localStorage
  let wishlist = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];

  // DOM Elements
  const badge = getOrCreateWishlistBadge();
  updateBadgeCount();
  initializeBookCards();

  // Helper: Get or Create Header Badge
  function getOrCreateWishlistBadge() {
    let badgeEl = document.getElementById('wishlist-badge') || document.querySelector('.nav-action .badge');
    if (!badgeEl) {
      const navActions = document.querySelectorAll('.nav-action');
      // Look for the nav action that contains "Wishlist" text
      for (const action of navActions) {
        if (action.textContent.includes('Wishlist')) {
          const iconWrap = action.querySelector('.icon-wrap');
          if (iconWrap) {
            badgeEl = document.createElement('span');
            badgeEl.className = 'badge';
            badgeEl.id = 'wishlist-badge';
            iconWrap.appendChild(badgeEl);
            break;
          }
        }
      }
    } else {
      badgeEl.id = 'wishlist-badge';
    }
    return badgeEl;
  }

  // Helper: Update Badge count value
  function updateBadgeCount() {
    if (badge) {
      badge.textContent = wishlist.length;
      if (wishlist.length > 0) {
        badge.style.display = 'flex';
      } else {
        badge.style.display = 'none'; // hide if empty for cleaner UI
      }
    }
  }

  // Helper: Parse book details from card
  function getBookData(card) {
    const coverEl = card.querySelector('.book-cover');
    const titleEl = card.querySelector('.title') || card.querySelector('.cover-title');
    const authorEl = card.querySelector('.author') || card.querySelector('.cover-author');
    const priceEl = card.querySelector('.price-row .now.price') || card.querySelector('.price-row .price');
    const genreEl = card.querySelector('.genre-tag');

    let bgImage = '';
    if (coverEl) {
      const bgStyle = coverEl.style.backgroundImage;
      const match = bgStyle.match(/url\(['"]?([^'"]+)['"]?\)/);
      if (match) bgImage = match[1];
    }

    return {
      title: titleEl ? titleEl.textContent.trim() : 'Unknown Title',
      author: authorEl ? authorEl.textContent.trim() : 'Unknown Author',
      price: priceEl ? priceEl.textContent.trim() : '',
      genre: genreEl ? genreEl.textContent.trim() : '',
      image: bgImage
    };
  }

  // Helper: Show custom Toast notification
  function showToast(message, isSuccess = true) {
    let toast = document.getElementById('uniself-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'uniself-toast';
      toast.className = 'toast-notification';
      document.body.appendChild(toast);
    }

    const heartIcon = isSuccess 
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

    toast.innerHTML = `${heartIcon}<span>${message}</span>`;
    toast.style.borderLeftColor = isSuccess ? 'var(--gold)' : 'var(--coral)';

    // Trigger transition
    toast.classList.remove('show'); // Reset class in case it was showing
    setTimeout(() => toast.classList.add('show'), 50);

    // Clear previous timeout if any
    if (toast.timeoutId) clearTimeout(toast.timeoutId);

    // Hide after 3 seconds
    toast.timeoutId = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Initialize all wishlist buttons on the page
  function initializeBookCards() {
    const bookCards = document.querySelectorAll('.book-card');
    
    bookCards.forEach(card => {
      const bookInfo = getBookData(card);
      const btn = card.querySelector('.wishlist-btn');

      if (btn) {
        const svgPath = btn.querySelector('path');
        
        // Check if book is already in wishlist
        const isWishlisted = wishlist.some(item => item.title === bookInfo.title);
        
        if (isWishlisted) {
          btn.classList.add('active');
          if (svgPath) {
            svgPath.setAttribute('fill', 'var(--coral)');
            svgPath.setAttribute('stroke', 'var(--coral)');
          }
        }

        // Toggle Wishlist handler
        btn.addEventListener('click', (e) => {
          e.stopPropagation(); // prevent card click navigation
          
          const index = wishlist.findIndex(item => item.title === bookInfo.title);
          
          if (svgPath) {
            if (index === -1) {
              // Add to wishlist
              wishlist.push(bookInfo);
              btn.classList.add('active');
              svgPath.setAttribute('fill', 'var(--coral)');
              svgPath.setAttribute('stroke', 'var(--coral)');
              showToast(`"${bookInfo.title}" added to wishlist`);
            } else {
              // Remove from wishlist
              wishlist.splice(index, 1);
              btn.classList.remove('active');
              svgPath.setAttribute('fill', 'none');
              svgPath.setAttribute('stroke', 'var(--coral)');
              showToast(`Removed from wishlist`, false);
            }
          }

          // Save state and update count
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(wishlist));
          updateBadgeCount();
        });
      }
    });
  }
});
