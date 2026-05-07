/**
 * NATIVE WISHLIST ENGINE — LiquidShop
 * localStorage-based wishlist with product page
 * toggle, collection page hearts, and wishlist page.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'nwe_wishlist';

  // ---- Core Storage ----
  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveWishlist(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    document.dispatchEvent(new CustomEvent('wishlist:updated', { detail: { items } }));
  }

  function isWishlisted(productId) {
    return getWishlist().some((item) => String(item.id) === String(productId));
  }

  function addToWishlist(product) {
    const items = getWishlist();
    if (!isWishlisted(product.id)) {
      items.push({
        id: String(product.id),
        title: product.title,
        url: product.url,
        image: product.image,
        price: product.price,
        addedAt: Date.now()
      });
      saveWishlist(items);
    }
  }

  function removeFromWishlist(productId) {
    const items = getWishlist().filter((item) => String(item.id) !== String(productId));
    saveWishlist(items);
  }

  function toggleWishlist(product) {
    if (isWishlisted(product.id)) {
      removeFromWishlist(product.id);
      return false;
    } else {
      addToWishlist(product);
      return true;
    }
  }

  // ---- Product Page Button ----
  document.querySelectorAll('[id^="nwe-toggle-"]').forEach((btn) => {
    const productId = btn.dataset.productId;

    // Set initial state
    if (isWishlisted(productId)) {
      btn.classList.add('nwe-wishlisted');
    }

    btn.addEventListener('click', () => {
      const product = {
        id: productId,
        title: btn.dataset.productTitle,
        url: btn.dataset.productUrl,
        image: btn.dataset.productImage,
        price: btn.dataset.productPrice
      };

      const added = toggleWishlist(product);
      btn.classList.toggle('nwe-wishlisted', added);

      // Pulse animation
      btn.classList.add('nwe-pulse');
      setTimeout(() => btn.classList.remove('nwe-pulse'), 500);
    });
  });

  // ---- Collection Page Hearts ----
  const template = document.getElementById('nwe-collection-btn-template');
  if (template) {
    // Find all product cards (common selectors)
    const productCards = document.querySelectorAll(
      '.product-card, .grid__item, .collection-product-card, [data-product-id]'
    );

    productCards.forEach((card) => {
      const link = card.querySelector('a[href*="/products/"]');
      if (!link) return;

      const url = link.getAttribute('href');
      const imgWrap = card.querySelector('.card__media, .product-card__image, .card-media') || card;

      // Make image wrapper relative for positioning
      if (getComputedStyle(imgWrap).position === 'static') {
        imgWrap.style.position = 'relative';
      }

      const clone = template.content.cloneNode(true);
      const heartBtn = clone.querySelector('.nwe-collection-heart');
      heartBtn.dataset.productUrl = url;

      // Check if already wishlisted (by URL match)
      const wishlist = getWishlist();
      const match = wishlist.find((item) => item.url === url);
      if (match) heartBtn.classList.add('nwe-wishlisted');

      heartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        // We need the product ID — fetch it
        const existing = getWishlist().find((item) => item.url === url);
        if (existing) {
          removeFromWishlist(existing.id);
          heartBtn.classList.remove('nwe-wishlisted');
        } else {
          // Fetch product data
          fetch(url + '.js')
            .then((res) => res.json())
            .then((product) => {
              addToWishlist({
                id: String(product.id),
                title: product.title,
                url: url,
                image: product.featured_image,
                price: (product.price / 100).toFixed(2)
              });
              heartBtn.classList.add('nwe-wishlisted');
            })
            .catch(() => {});
        }
      });

      imgWrap.appendChild(clone);
    });
  }

  // ---- Wishlist Page ----
  const pageGrid = document.getElementById('nwe-page-grid');
  const emptyState = document.getElementById('nwe-empty');
  const countEl = document.getElementById('nwe-count');
  const shareWrap = document.getElementById('nwe-share');

  if (pageGrid) {
    renderWishlistPage();
    document.addEventListener('wishlist:updated', renderWishlistPage);
  }

  function renderWishlistPage() {
    const items = getWishlist();
    pageGrid.innerHTML = '';

    if (countEl) countEl.textContent = items.length;

    if (items.length === 0) {
      if (emptyState) emptyState.classList.add('nwe-visible');
      if (shareWrap) shareWrap.style.display = 'none';
      return;
    }

    if (emptyState) emptyState.classList.remove('nwe-visible');
    if (shareWrap) shareWrap.style.display = '';

    items.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'nwe-page-card';
      card.innerHTML = `
        <a href="${item.url}">
          <img src="${item.image}" alt="${item.title}" class="nwe-page-card-img" loading="lazy" width="200" height="200">
        </a>
        <div class="nwe-page-card-body">
          <a href="${item.url}" class="nwe-page-card-title">${item.title}</a>
          <div class="nwe-page-card-price">${item.price}</div>
          <button class="nwe-page-card-remove" data-id="${item.id}" type="button">Remove</button>
        </div>
      `;
      card.querySelector('.nwe-page-card-remove').addEventListener('click', () => {
        removeFromWishlist(item.id);
        renderWishlistPage();
      });
      pageGrid.appendChild(card);
    });
  }

  // ---- Share Wishlist ----
  const shareBtn = document.getElementById('nwe-share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const items = getWishlist();
      const handles = items.map((i) => i.url.split('/products/')[1]).filter(Boolean);
      const shareUrl = window.location.origin + '/pages/wishlist?items=' + handles.join(',');

      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          shareBtn.textContent = '✓ Link copied!';
          setTimeout(() => { shareBtn.textContent = '🔗 Share Wishlist'; }, 2000);
        });
      } else {
        prompt('Copy this link to share your wishlist:', shareUrl);
      }
    });
  }
})();
