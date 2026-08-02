/* ==========================================================================
   TravelGo - Interactive Platform Engine JavaScript
   Handles: State Store, Currency Conversion, Filter/Search Engine, Leaflet Map,
   Wishlist Drawer, Booking Modal Checkout Flow, Trip Planner, Reviews & Toasts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Data Store & State ---
  const state = {
    currency: 'USD',
    rates: { USD: 1, EUR: 0.92, GBP: 0.78, LKR: 300, JPY: 155 },
    currencySymbols: { USD: '$', EUR: '€', GBP: '£', LKR: 'Rs ', JPY: '¥' },
    activeCategory: 'all',
    searchQuery: '',
    maxPrice: 2000,
    wishlist: JSON.parse(localStorage.getItem('travelgo_wishlist') || '[]'),
    customTrip: JSON.parse(localStorage.getItem('travelgo_trip') || '[]'),
    activeBooking: null,
    reviews: [
      { name: "Sarah Jenkins", location: "United Kingdom", rating: 5, comment: "TravelGo made our Sri Lanka safari trip to Yala & Sigiriya completely unforgettable! Smooth booking and excellent support.", date: "July 2026", avatar: "SJ" },
      { name: "Carlos Mendez", location: "Spain", rating: 5, comment: "The custom trip planner is incredible. We organized our 10-day European tour in minutes and saved 15% with promo codes!", date: "June 2026", avatar: "CM" },
      { name: "Ayesha Perera", location: "Sri Lanka", rating: 5, comment: "Horton Plains and World's End trip was booked seamlessly. Highly recommend TravelGo to everyone!", date: "May 2026", avatar: "AP" }
    ]
  };

  // --- Destinations Database ---
  const destinations = [
    {
      id: "sigiriya",
      name: "Sigiriya Rock Fortress",
      location: "Central Province, Sri Lanka",
      region: "srilanka",
      category: "culture",
      priceUSD: 120,
      rating: 4.9,
      reviewsCount: 340,
      image: "./sigiriya.jpg",
      gallery: ["./sigiriya.jpg", "./sigiriya1.jpg", "./sigiriya2.jpg", "./sigiriya3.jpg"],
      pageUrl: "./Sigiriya.html",
      lat: 7.9570,
      lng: 80.7603,
      badge: "Must Visit",
      description: "Explore the ancient palace fortress built atop a 200-meter high rock. Features world-famous frescoes and breathtaking panoramic views of tropical jungle.",
      amenities: ["Guided Tour", "Ticket Included", "Transport", "Photo Spot", "Ancient History"]
    },
    {
      id: "horton-plains",
      name: "Horton Plains & World's End",
      location: "Nuwara Eliya, Sri Lanka",
      region: "srilanka",
      category: "nature",
      priceUSD: 95,
      rating: 4.8,
      reviewsCount: 215,
      image: "./Horton Plains.jpg",
      gallery: ["./Horton Plains.jpg", "./116-1024x683.jpg", "./20180125_065634-1024x576.jpg"],
      pageUrl: "./Horton Plains.html",
      lat: 6.8028,
      lng: 80.8091,
      badge: "Nature Park",
      description: "A high-altitude cloud forest featuring Baker's Falls and the sheer 880-meter drop at World's End. Rich in rare flora and endemic wildlife.",
      amenities: ["Hiking Trail", "Wildlife Spotting", "Breakfast Box", "National Park Pass"]
    },
    {
      id: "yala",
      name: "Yala National Wildlife Safari",
      location: "Southern Province, Sri Lanka",
      region: "srilanka",
      category: "wildlife",
      priceUSD: 140,
      rating: 4.9,
      reviewsCount: 410,
      image: "./yala.jpg",
      gallery: ["./yala.jpg", "./yala1.jpg", "./yala2.jpg", "./yala5.jpg"],
      pageUrl: "./Yala.html",
      lat: 6.3725,
      lng: 81.5185,
      badge: "Top Safari",
      description: "World-famous national park with one of the highest leopard densities globally, along with wild elephants, sloth bears, and diverse bird species.",
      amenities: ["4x4 Safari Jeep", "Wildlife Ranger", "Hotel Pickup", "Binoculars Provided"]
    },
    {
      id: "riverston",
      name: "Riverston Peak & Knuckles",
      location: "Matale, Sri Lanka",
      region: "srilanka",
      category: "mountains",
      priceUSD: 85,
      rating: 4.7,
      reviewsCount: 180,
      image: "./reverston.jpg",
      gallery: ["./reverston.jpg", "./reverston1.jpg", "./reverston2.jpg"],
      pageUrl: "./Reverston.html",
      lat: 7.5256,
      lng: 80.7380,
      badge: "Hiking Spot",
      description: "Stunning mountain peak within the UNESCO Knuckles Range offering mist-filled ridge walks, cascading waterfalls, and scenic viewpoints.",
      amenities: ["Mountain Guide", "Trekking Gear", "Packed Lunch", "Scenic Overlooks"]
    },
    {
      id: "bali",
      name: "Bali Island Luxury Escape",
      location: "Bali, Indonesia",
      region: "global",
      category: "beaches",
      priceUSD: 450,
      rating: 4.9,
      reviewsCount: 620,
      image: "./girl.jpg",
      gallery: ["./girl.jpg", "./bg.jpg"],
      pageUrl: "#",
      lat: -8.4095,
      lng: 115.1889,
      badge: "Popular",
      description: "Tropical paradise known for lush rice terraces, sacred temples, pristine beaches, and serene luxury wellness retreats.",
      amenities: ["Beachfront Villa", "Spa Treatment", "Temple Tour", "Infinity Pool"]
    },
    {
      id: "kyoto",
      name: "Kyoto Heritage & Temples",
      location: "Kyoto, Japan",
      region: "global",
      category: "culture",
      priceUSD: 380,
      rating: 4.9,
      reviewsCount: 510,
      image: "./temple.jpg",
      gallery: ["./temple.jpg"],
      pageUrl: "#",
      lat: 35.0116,
      lng: 135.7681,
      badge: "Cultural Gold",
      description: "Experience Japan's traditional heartland filled with historic wooden shrines, bamboo groves, tea houses, and exquisite gardens.",
      amenities: ["Bullet Train Pass", "Traditional Tea Ceremony", "English Guide", "Hotel Stay"]
    },
    {
      id: "swiss-alps",
      name: "Swiss Alps Adventure Tour",
      location: "Zermatt, Switzerland",
      region: "global",
      category: "mountains",
      priceUSD: 620,
      rating: 4.95,
      reviewsCount: 480,
      image: "./20180125_065634-1024x576.jpg",
      gallery: ["./20180125_065634-1024x576.jpg"],
      pageUrl: "#",
      lat: 45.9765,
      lng: 7.7491,
      badge: "Luxury Alpine",
      description: "Soak in views of the Iconic Matterhorn, ride scenic alpine railways, and experience world-class skiing and mountain lodge hospitality.",
      amenities: ["Cable Car Pass", "Alpine Lodge", "Ski Gear Rental", "Gourmet Dining"]
    }
  ];

  // --- Helper Functions ---
  const formatPrice = (priceUSD) => {
    const rate = state.rates[state.currency] || 1;
    const symbol = state.currencySymbols[state.currency] || '$';
    const converted = Math.round(priceUSD * rate);
    return `${symbol}${converted.toLocaleString()}`;
  };

  const showToast = (message, icon = 'ri-checkbox-circle-fill') => {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  };

  // --- Header Scrolled & Mobile Nav ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  mobileToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');
  });

  // --- Theme Toggle ---
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('travelgo_theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  themeToggle?.addEventListener('click', () => {
    const active = document.documentElement.getAttribute('data-theme');
    const next = active === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('travelgo_theme', next);
    themeToggle.innerHTML = next === 'dark' ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-line"></i>';
    showToast(`Switched to ${next} theme mode`);
  });

  // --- Currency Selector ---
  const currencySelect = document.getElementById('currency-select');
  if (currencySelect) {
    currencySelect.value = state.currency;
    currencySelect.addEventListener('change', (e) => {
      state.currency = e.target.value;
      renderDestinations();
      renderPlannerSummary();
      renderWishlistDrawer();
      showToast(`Currency changed to ${state.currency}`);
    });
  }

  // --- Wishlist Management ---
  const wishlistCountBadge = document.getElementById('wishlist-count');
  const wishlistDrawer = document.getElementById('wishlist-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const wishlistBtn = document.getElementById('wishlist-btn');
  const closeWishlistBtn = document.getElementById('close-wishlist');

  const updateWishlistBadge = () => {
    if (wishlistCountBadge) {
      wishlistCountBadge.textContent = state.wishlist.length;
    }
  };

  const toggleFavorite = (id) => {
    const idx = state.wishlist.indexOf(id);
    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      showToast('Removed from Wishlist', 'ri-heart-line');
    } else {
      state.wishlist.push(id);
      showToast('Saved to Wishlist!', 'ri-heart-fill');
    }
    localStorage.setItem('travelgo_wishlist', JSON.stringify(state.wishlist));
    updateWishlistBadge();
    renderDestinations();
    renderWishlistDrawer();
  };

  wishlistBtn?.addEventListener('click', () => {
    renderWishlistDrawer();
    wishlistDrawer?.classList.add('active');
    drawerOverlay?.classList.add('active');
  });

  const closeWishlist = () => {
    wishlistDrawer?.classList.remove('active');
    drawerOverlay?.classList.remove('active');
  };

  closeWishlistBtn?.addEventListener('click', closeWishlist);
  drawerOverlay?.addEventListener('click', closeWishlist);

  const renderWishlistDrawer = () => {
    const body = document.getElementById('wishlist-drawer-body');
    if (!body) return;

    const favDestinations = destinations.filter(d => state.wishlist.includes(d.id));

    if (favDestinations.length === 0) {
      body.innerHTML = `
        <div style="text-align:center; padding: 3rem 1rem; color: var(--text-muted);">
          <i class="ri-heart-line" style="font-size:3rem; margin-bottom:1rem; display:block; opacity:0.5;"></i>
          <p>Your wishlist is empty.</p>
          <small>Click the heart icon on any destination to save it here!</small>
        </div>
      `;
      return;
    }

    body.innerHTML = favDestinations.map(item => `
      <div class="fav-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="fav-item-details" style="flex-grow:1;">
          <h5>${item.name}</h5>
          <p>${formatPrice(item.priceUSD)}</p>
        </div>
        <button class="btn-icon remove-fav-btn" data-id="${item.id}" style="color:var(--danger); width:32px; height:32px;">
          <i class="ri-delete-bin-line"></i>
        </button>
      </div>
    `).join('');

    body.querySelectorAll('.remove-fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        toggleFavorite(id);
      });
    });
  };

  // --- Render Destinations Engine ---
  const destinationGrid = document.getElementById('destination-grid');

  const renderDestinations = () => {
    if (!destinationGrid) return;

    let filtered = destinations.filter(d => {
      const matchesCategory = state.activeCategory === 'all' || d.category === state.activeCategory;
      const matchesSearch = d.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                            d.location.toLowerCase().includes(state.searchQuery.toLowerCase());
      const matchesPrice = d.priceUSD <= state.maxPrice;
      return matchesCategory && matchesSearch && matchesPrice;
    });

    if (filtered.length === 0) {
      destinationGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
          <i class="ri-compass-line" style="font-size: 3.5rem; color: var(--primary); margin-bottom: 1rem; display: block;"></i>
          <h3>No Destinations Found</h3>
          <p style="color: var(--text-muted); max-width: 450px; margin: 0.5rem auto 1.5rem;">
            Try adjusting your search criteria or resetting category filters to discover more amazing spots.
          </p>
          <button id="reset-filters-btn" class="btn btn-secondary">Reset Filters</button>
        </div>
      `;
      document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        state.activeCategory = 'all';
        state.searchQuery = '';
        state.maxPrice = 2000;
        document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
        document.querySelector('.category-pill[data-cat="all"]')?.classList.add('active');
        renderDestinations();
      });
      return;
    }

    destinationGrid.innerHTML = filtered.map(item => {
      const isFav = state.wishlist.includes(item.id);
      return `
        <div class="card" data-id="${item.id}">
          <div class="card-img-wrap">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <span class="badge badge-accent card-badge">${item.badge}</span>
            <button class="card-fav-btn ${isFav ? 'active' : ''}" data-id="${item.id}">
              <i class="${isFav ? 'ri-heart-fill' : 'ri-heart-line'}"></i>
            </button>
          </div>
          <div class="card-body">
            <div class="card-location"><i class="ri-map-pin-line"></i> ${item.location}</div>
            <h3 class="card-title">${item.name}</h3>
            <p class="card-desc">${item.description}</p>
            <div class="card-rating">
              <i class="ri-star-fill"></i> ${item.rating} 
              <span style="color: var(--text-muted); font-weight: 400;">(${item.reviewsCount} reviews)</span>
            </div>
            <div class="card-footer">
              <div class="card-price">
                <span class="price-amount">${formatPrice(item.priceUSD)}</span>
                <span class="price-unit">per person</span>
              </div>
              <div style="display:flex; gap:0.5rem;">
                <button class="btn btn-secondary view-details-btn" data-id="${item.id}">Details</button>
                <button class="btn btn-primary book-now-btn" data-id="${item.id}">Book</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach Event Listeners
    destinationGrid.querySelectorAll('.card-fav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        toggleFavorite(id);
      });
    });

    destinationGrid.querySelectorAll('.view-details-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-id');
        openDestinationModal(id);
      });
    });

    destinationGrid.querySelectorAll('.book-now-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-id');
        openBookingModal(id);
      });
    });
  };

  // Category Pills Event Listeners
  document.querySelectorAll('.category-pill').forEach(pill => {
    pill.addEventListener('click', (e) => {
      document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeCategory = pill.getAttribute('data-cat');
      renderDestinations();
    });
  });

  // Search Inputs
  const searchInput = document.getElementById('search-dest-input');
  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderDestinations();
  });

  // Price Range
  const priceRange = document.getElementById('price-range');
  const priceValDisplay = document.getElementById('price-range-val');
  priceRange?.addEventListener('input', (e) => {
    state.maxPrice = Number(e.target.value);
    if (priceValDisplay) priceValDisplay.textContent = formatPrice(state.maxPrice);
    renderDestinations();
  });

  // Hero Search Form Handler
  const heroSearchBtn = document.getElementById('hero-search-btn');
  heroSearchBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    const heroInput = document.getElementById('hero-search-input');
    if (heroInput && heroInput.value) {
      state.searchQuery = heroInput.value;
      renderDestinations();
      document.getElementById('explore-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Search Tabs
  document.querySelectorAll('.search-tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.search-tab-btn').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tabType = tab.getAttribute('data-tab');
      showToast(`Selected mode: ${tabType.toUpperCase()}`);
    });
  });

  // --- Modal Engine (Details & Booking) ---
  const destModalBackdrop = document.getElementById('dest-modal-backdrop');
  const destModalBody = document.getElementById('dest-modal-body');
  const closeDestModalBtn = document.getElementById('close-dest-modal');

  const openDestinationModal = (id) => {
    const item = destinations.find(d => d.id === id);
    if (!item || !destModalBody) return;

    destModalBody.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="modal-hero-img">
      <div class="modal-body">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem;">
          <div>
            <span class="badge badge-primary">${item.badge}</span>
            <h2 style="font-size: 2rem; margin-top:0.3rem;">${item.name}</h2>
            <p style="color:var(--primary); font-weight:700;"><i class="ri-map-pin-line"></i> ${item.location}</p>
          </div>
          <div style="text-align:right;">
            <div style="font-size:1.8rem; font-weight:800; color:var(--primary); font-family:var(--font-heading);">${formatPrice(item.priceUSD)}</div>
            <small style="color:var(--text-muted);">per person</small>
          </div>
        </div>

        <p style="color:var(--text-muted); line-height:1.7; margin-bottom:1.5rem;">${item.description}</p>

        <h4>Included Amenities & Experiences</h4>
        <div class="amenities-grid">
          ${item.amenities.map(a => `<div class="amenity-chip"><i class="ri-checkbox-circle-fill"></i> ${a}</div>`).join('')}
        </div>

        ${item.pageUrl !== '#' ? `
          <div style="background:var(--primary-light); padding:1rem; border-radius:var(--radius-sm); margin-bottom:1.5rem; display:flex; align-items:center; justify-content:space-between;">
            <div>
              <strong style="color:var(--primary);">Dedicated Page Available</strong>
              <p style="font-size:0.85rem; color:var(--text-muted); margin:0;">Explore detailed photo gallery and local guide notes.</p>
            </div>
            <a href="${item.pageUrl}" class="btn btn-secondary" target="_blank">View Guide <i class="ri-arrow-right-line"></i></a>
          </div>
        ` : ''}

        <div style="display:flex; gap:1rem; margin-top:2rem;">
          <button class="btn btn-primary" id="modal-book-now-btn" style="flex:1;"><i class="ri-calendar-check-line"></i> Book This Tour Now</button>
          <button class="btn btn-secondary" id="modal-add-planner-btn"><i class="ri-add-line"></i> Add to Trip Planner</button>
        </div>
      </div>
    `;

    destModalBackdrop?.classList.add('active');

    document.getElementById('modal-book-now-btn')?.addEventListener('click', () => {
      destModalBackdrop?.classList.remove('active');
      openBookingModal(id);
    });

    document.getElementById('modal-add-planner-btn')?.addEventListener('click', () => {
      addToPlanner(id);
    });
  };

  closeDestModalBtn?.addEventListener('click', () => destModalBackdrop?.classList.remove('active'));
  destModalBackdrop?.addEventListener('click', (e) => {
    if (e.target === destModalBackdrop) destModalBackdrop.classList.remove('active');
  });

  // Booking Checkout Modal Flow
  const bookingModalBackdrop = document.getElementById('booking-modal-backdrop');
  const bookingModalBody = document.getElementById('booking-modal-body');
  const closeBookingModalBtn = document.getElementById('close-booking-modal');

  const openBookingModal = (id) => {
    const item = destinations.find(d => d.id === id);
    if (!item || !bookingModalBody) return;

    state.activeBooking = {
      destination: item,
      guests: 1,
      days: 3,
      discount: 0,
      promoApplied: false
    };

    renderBookingStep1();
    bookingModalBackdrop?.classList.add('active');
  };

  const renderBookingStep1 = () => {
    const item = state.activeBooking.destination;
    const basePrice = item.priceUSD * state.activeBooking.guests * (state.activeBooking.days / 2);
    const finalUSD = basePrice * (1 - state.activeBooking.discount);

    bookingModalBody.innerHTML = `
      <div class="modal-body">
        <h3 style="font-size:1.8rem; margin-bottom:0.5rem;">Book Your Journey to ${item.name}</h3>
        <p style="color:var(--text-muted); margin-bottom:1.5rem;">Complete your details to generate your TravelGo booking reference.</p>
        
        <form id="booking-checkout-form" style="display:flex; flex-direction:column; gap:1.2rem;">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div class="input-group">
              <label><i class="ri-user-line"></i> Full Name</label>
              <input type="text" class="input-field" id="book-name" required placeholder="John Doe">
            </div>
            <div class="input-group">
              <label><i class="ri-mail-line"></i> Email Address</label>
              <input type="email" class="input-field" id="book-email" required placeholder="john@example.com">
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:1rem;">
            <div class="input-group">
              <label><i class="ri-calendar-line"></i> Travel Date</label>
              <input type="date" class="input-field" id="book-date" required value="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="input-group">
              <label><i class="ri-team-line"></i> Guests</label>
              <input type="number" class="input-field" id="book-guests" min="1" max="20" value="${state.activeBooking.guests}">
            </div>
            <div class="input-group">
              <label><i class="ri-time-line"></i> Duration (Days)</label>
              <input type="number" class="input-field" id="book-days" min="1" max="30" value="${state.activeBooking.days}">
            </div>
          </div>

          <div class="input-group">
            <label><i class="ri-ticket-line"></i> Promo Code</label>
            <div style="display:flex; gap:0.5rem;">
              <input type="text" class="input-field" id="book-promo" placeholder="Enter TRAVELGO10 for 10% off" ${state.activeBooking.promoApplied ? 'disabled' : ''}>
              <button type="button" class="btn btn-secondary" id="apply-promo-btn">Apply</button>
            </div>
          </div>

          <div style="background:var(--bg-main); padding:1.2rem; border-radius:var(--radius-sm); border:1px solid var(--border-color); margin-top:0.5rem;">
            <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
              <span>Base Price (${state.activeBooking.guests} guests, ${state.activeBooking.days} days):</span>
              <strong>${formatPrice(basePrice)}</strong>
            </div>
            ${state.activeBooking.discount > 0 ? `
              <div style="display:flex; justify-content:space-between; color:var(--secondary); margin-bottom:0.5rem;">
                <span>Discount (10% OFF):</span>
                <strong>-${formatPrice(basePrice * state.activeBooking.discount)}</strong>
              </div>
            ` : ''}
            <div style="display:flex; justify-content:space-between; font-size:1.3rem; font-weight:800; border-top:1px solid var(--border-color); padding-top:0.75rem; margin-top:0.5rem;">
              <span>Total Estimated Cost:</span>
              <span style="color:var(--primary);">${formatPrice(finalUSD)}</span>
            </div>
          </div>

          <button type="submit" class="btn btn-primary" style="padding:1rem; font-size:1.05rem; margin-top:0.5rem;">
            Confirm & Generate Ticket <i class="ri-check-double-line"></i>
          </button>
        </form>
      </div>
    `;

    // Guests & Days inputs recalculate
    document.getElementById('book-guests')?.addEventListener('change', (e) => {
      state.activeBooking.guests = Math.max(1, Number(e.target.value));
      renderBookingStep1();
    });

    document.getElementById('book-days')?.addEventListener('change', (e) => {
      state.activeBooking.days = Math.max(1, Number(e.target.value));
      renderBookingStep1();
    });

    // Promo Code
    document.getElementById('apply-promo-btn')?.addEventListener('click', () => {
      const promoInput = document.getElementById('book-promo');
      if (promoInput && promoInput.value.trim().toUpperCase() === 'TRAVELGO10') {
        state.activeBooking.discount = 0.10;
        state.activeBooking.promoApplied = true;
        showToast('Promo code applied! 10% discount added.');
        renderBookingStep1();
      } else {
        showToast('Invalid promo code. Try TRAVELGO10', 'ri-error-warning-line');
      }
    });

    // Form submission -> Step 2 Confirmation Receipt
    document.getElementById('booking-checkout-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name').value;
      const email = document.getElementById('book-email').value;
      const date = document.getElementById('book-date').value;
      renderBookingConfirmation(name, email, date, finalUSD);
    });
  };

  const renderBookingConfirmation = (name, email, date, finalUSD) => {
    const item = state.activeBooking.destination;
    const bookingRef = 'TGO-' + Math.floor(100000 + Math.random() * 900000);

    bookingModalBody.innerHTML = `
      <div class="modal-body" style="text-align:center;">
        <div style="width:70px; height:70px; background:#dcfce7; color:var(--secondary); border-radius:50%; display:inline-flex; align-items:center; justify-content:center; font-size:2.5rem; margin-bottom:1rem;">
          <i class="ri-checkbox-circle-fill"></i>
        </div>
        <h2 style="font-size:2rem; margin-bottom:0.5rem;">Booking Confirmed!</h2>
        <p style="color:var(--text-muted); max-width:480px; margin:0 auto 1.5rem;">
          Thank you, <strong>${name}</strong>! Your reservation to <strong>${item.name}</strong> is confirmed. A confirmation receipt has been sent to <strong>${email}</strong>.
        </p>

        <div class="ticket-box">
          <div class="ticket-header">TRAVELGO TICKET RECEIPT</div>
          <div style="font-size:0.9rem; color:var(--text-muted); margin-bottom:1rem;">Reference: <strong style="color:var(--text-main);">${bookingRef}</strong></div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; text-align:left; font-size:0.9rem;">
            <div><strong>Destination:</strong> ${item.name}</div>
            <div><strong>Travel Date:</strong> ${date}</div>
            <div><strong>Guests:</strong> ${state.activeBooking.guests} Traveler(s)</div>
            <div><strong>Duration:</strong> ${state.activeBooking.days} Days</div>
            <div style="grid-column:1 / -1; border-top:1px dashed #ccc; padding-top:0.5rem; margin-top:0.5rem;">
              <strong>Total Amount Paid:</strong> <span style="color:var(--primary); font-weight:800; font-size:1.1rem;">${formatPrice(finalUSD)}</span>
            </div>
          </div>
        </div>

        <div style="margin-top:2rem; display:flex; gap:1rem; justify-content:center;">
          <button class="btn btn-primary" onclick="window.print()"><i class="ri-printer-line"></i> Print Receipt</button>
          <button class="btn btn-secondary" id="close-ticket-btn">Done</button>
        </div>
      </div>
    `;

    document.getElementById('close-ticket-btn')?.addEventListener('click', () => {
      bookingModalBackdrop?.classList.remove('active');
    });
  };

  closeBookingModalBtn?.addEventListener('click', () => bookingModalBackdrop?.classList.remove('active'));

  // --- Custom Trip Planner Engine ---
  const plannerGrid = document.getElementById('planner-select-grid');

  const addToPlanner = (id) => {
    if (!state.customTrip.includes(id)) {
      state.customTrip.push(id);
      localStorage.setItem('travelgo_trip', JSON.stringify(state.customTrip));
      showToast('Added to custom trip itinerary!');
      renderPlannerSummary();
    } else {
      showToast('Already in your itinerary.', 'ri-information-line');
    }
  };

  const removeFromPlanner = (id) => {
    const idx = state.customTrip.indexOf(id);
    if (idx > -1) {
      state.customTrip.splice(idx, 1);
      localStorage.setItem('travelgo_trip', JSON.stringify(state.customTrip));
      showToast('Removed from itinerary');
      renderPlannerSummary();
    }
  };

  const renderPlannerControls = () => {
    if (!plannerGrid) return;
    plannerGrid.innerHTML = destinations.map(item => `
      <div class="planner-item-card">
        <img src="${item.image}" alt="${item.name}">
        <div class="planner-item-info" style="flex-grow:1;">
          <h5>${item.name}</h5>
          <p>${formatPrice(item.priceUSD)}</p>
        </div>
        <button class="btn btn-secondary btn-icon add-trip-btn" data-id="${item.id}">
          <i class="ri-add-line"></i>
        </button>
      </div>
    `).join('');

    plannerGrid.querySelectorAll('.add-trip-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-id');
        addToPlanner(id);
      });
    });
  };

  const renderPlannerSummary = () => {
    const spotList = document.getElementById('trip-spot-list');
    const totalDisplay = document.getElementById('planner-total-cost');
    if (!spotList || !totalDisplay) return;

    const selectedItems = destinations.filter(d => state.customTrip.includes(d.id));
    const totalCost = selectedItems.reduce((sum, item) => sum + item.priceUSD, 0);

    if (selectedItems.length === 0) {
      spotList.innerHTML = `
        <li style="text-align:center; color:var(--text-muted); font-size:0.85rem; padding:1.5rem 0;">
          No spots added yet. Select destinations on the left!
        </li>
      `;
    } else {
      spotList.innerHTML = selectedItems.map(item => `
        <li class="trip-spot-item">
          <span><i class="ri-map-pin-2-fill" style="color:var(--primary);"></i> ${item.name}</span>
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <strong>${formatPrice(item.priceUSD)}</strong>
            <button class="btn-icon remove-trip-btn" data-id="${item.id}" style="width:26px; height:26px; color:var(--danger);">
              <i class="ri-close-line"></i>
            </button>
          </div>
        </li>
      `).join('');

      spotList.querySelectorAll('.remove-trip-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = btn.getAttribute('data-id');
          removeFromPlanner(id);
        });
      });
    }

    totalDisplay.textContent = formatPrice(totalCost);
  };

  document.getElementById('clear-trip-btn')?.addEventListener('click', () => {
    state.customTrip = [];
    localStorage.removeItem('travelgo_trip');
    renderPlannerSummary();
    showToast('Trip itinerary reset.');
  });

  document.getElementById('save-trip-btn')?.addEventListener('click', () => {
    if (state.customTrip.length === 0) {
      showToast('Add at least one destination first!', 'ri-error-warning-line');
      return;
    }
    showToast('Itinerary saved! You can book all spots in one package.', 'ri-checkbox-circle-fill');
  });

  // --- Reviews Component ---
  const reviewsContainer = document.getElementById('reviews-container');

  const renderReviews = () => {
    if (!reviewsContainer) return;
    reviewsContainer.innerHTML = state.reviews.map(r => `
      <div class="review-card">
        <div class="review-author">
          <div class="author-avatar">${r.avatar}</div>
          <div class="author-info">
            <h4>${r.name}</h4>
            <p>${r.location} • ${r.date}</p>
          </div>
        </div>
        <div class="review-stars">
          ${'<i class="ri-star-fill"></i>'.repeat(r.rating)}
        </div>
        <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6;">"${r.comment}"</p>
      </div>
    `).join('');
  };

  let selectedRating = 5;
  const starPicker = document.getElementById('star-picker');
  starPicker?.querySelectorAll('i').forEach(star => {
    star.addEventListener('click', () => {
      selectedRating = Number(star.getAttribute('data-star'));
      starPicker.querySelectorAll('i').forEach((s, idx) => {
        if (idx < selectedRating) s.classList.add('selected');
        else s.classList.remove('selected');
      });
    });
  });

  const reviewForm = document.getElementById('add-review-form');
  reviewForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('rev-name').value;
    const location = document.getElementById('rev-location').value;
    const comment = document.getElementById('rev-comment').value;

    const newRev = {
      name,
      location,
      rating: selectedRating,
      comment,
      date: 'Just now',
      avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) || 'TG'
    };

    state.reviews.unshift(newRev);
    renderReviews();
    reviewForm.reset();
    showToast('Thank you! Your review has been published.');
  });

  // Newsletter Form
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    if (email) {
      showToast('Subscribed! Use code TRAVELGO10 for 10% off your first booking.', 'ri-mail-send-line');
      e.target.reset();
    }
  });

  // --- Leaflet Interactive Map ---
  const initLeafletMap = () => {
    const mapElement = document.getElementById('leaflet-map');
    if (!mapElement || typeof L === 'undefined') return;

    const map = L.map('leaflet-map').setView([7.8731, 80.7718], 4);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);

    destinations.forEach(item => {
      const marker = L.marker([item.lat, item.lng]).addTo(map);
      marker.bindPopup(`
        <div style="width:180px;">
          <img src="${item.image}" style="width:100%; height:90px; object-fit:cover; border-radius:6px; margin-bottom:6px;">
          <h4 style="margin:0 0 4px 0; font-size:0.95rem;">${item.name}</h4>
          <p style="margin:0 0 6px 0; font-size:0.8rem; color:#666;">${item.location}</p>
          <strong style="color:#2563eb; font-size:0.9rem;">${formatPrice(item.priceUSD)}</strong>
        </div>
      `);
    });
  };

  // --- Initial Invocation ---
  updateWishlistBadge();
  renderDestinations();
  renderPlannerControls();
  renderPlannerSummary();
  renderReviews();
  setTimeout(initLeafletMap, 500);
});