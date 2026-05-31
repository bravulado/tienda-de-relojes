let products = JSON.parse(localStorage.getItem('chronos_products')) || [
    {
        id: 1,
        name: "Perpetual One",
        brand: "Maison Elite",
        price: 2450,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80",
        description: "Un reloj automático con diseño minimalista y elegancia atemporal.",
        category: "luxury",
        colors: [
            { name: "Oro Rose", hex: "#B76E79" },
            { name: "Plata", hex: "#C0C0C0" },
            { name: "Negro", hex: "#1A1A1A" }
        ],
        features: ["Movimiento automático", "Caja de acero inoxidable", "Resistencia al agua 100m", "Cristal zafiro"],
        stock: 10,
        rating: 4.8,
        reviews: [
            { name: "Carlos M.", rating: 5, comment: "Excelente calidad, supera mis expectativas.", date: "2026-01-15" },
            { name: "Ana L.", rating: 4, comment: "Hermoso diseño, muy elegante.", date: "2026-02-20" }
        ]
    },
    {
        id: 2,
        name: "Sport Chrono",
        brand: "Velocity",
        price: 1850,
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80",
        description: "Cronógrafo deportivo diseñado para alto rendimiento.",
        category: "sport",
        colors: [
            { name: "Azul", hex: "#1E3A5F" },
            { name: "Negro", hex: "#1A1A1A" },
            { name: "Blanco", hex: "#FAFAFA" }
        ],
        features: ["Cronógrafo", "Resistencia al agua 200m", "Correa de caucho", "Luz LED"],
        stock: 15,
        rating: 4.5,
        reviews: [
            { name: "Miguel R.", rating: 5, comment: "Perfecto para deportes acuáticos.", date: "2026-03-10" }
        ]
    },
    {
        id: 3,
        name: "Classic Elegance",
        brand: "Heritage",
        price: 3200,
        image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=600&q=80",
        description: "La esencia de la elegancia clásica en tu muñeca.",
        category: "classic",
        colors: [
            { name: "Dorado", hex: "#C9A962" },
            { name: "Plata", hex: "#C0C0C0" }
        ],
        features: ["Movimiento suizo", "Bisel de oro", "Correa de piel genuina", "Fecha"],
        stock: 8,
        rating: 4.9,
        reviews: [
            { name: "Elena G.", rating: 5, comment: "Una pieza de colección impresionante.", date: "2026-01-28" }
        ]
    },
    {
        id: 4,
        name: "Urban Minimal",
        brand: "Metro",
        price: 950,
        image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600&q=80",
        description: "Diseño minimalista para la vida urbana moderna.",
        category: "classic",
        colors: [
            { name: "Gris", hex: "#808080" },
            { name: "Negro", hex: "#1A1A1A" },
            { name: "Blanco", hex: "#FAFAFA" }
        ],
        features: ["Cuarzo de precisión", "Caja de aluminio", "Correa de malla", "Ultra delgado"],
        stock: 20,
        rating: 4.3,
        reviews: [
            { name: "David S.", rating: 4, comment: "Sencillo y elegante, me encanta.", date: "2026-02-14" }
        ]
    },
    {
        id: 5,
        name: "Diver Pro",
        brand: "Oceanic",
        price: 2100,
        image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80",
        description: "Reloj de buceo profesional con tecnología avanzada.",
        category: "sport",
        colors: [
            { name: "Verde", hex: "#2D5A3D" },
            { name: "Negro", hex: "#1A1A1A" },
            { name: "Azul", hex: "#1E3A5F" }
        ],
        features: ["Válvula de helio", "Resistencia 500m", "Bisel unidireccional", "Correa de silicona"],
        stock: 12,
        rating: 4.7,
        reviews: [
            { name: "Javier T.", rating: 5, comment: "El mejor reloj de buceo que he tenido.", date: "2026-03-05" }
        ]
    },
    {
        id: 6,
        name: "Royal Gold",
        brand: "Maison Elite",
        price: 5800,
        image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=600&q=80",
        description: "La máxima expresión del lujo en un reloj exclusivo.",
        category: "luxury",
        colors: [
            { name: "Oro", hex: "#C9A962" },
            { name: "Oro Rose", hex: "#B76E79" }
        ],
        features: ["Oro 18k", "Diamantes en bisel", "Edición limitada", "Movimiento tourbillon"],
        stock: 5,
        rating: 5.0,
        reviews: [
            { name: "Isabel P.", rating: 5, comment: "Una inversión que vale cada céntimo.", date: "2026-01-10" }
        ]
    }
];

// Ensure products from admin have rating property
products = products.map(function(p) {
    if (p.rating === undefined && p.reviews && p.reviews.length > 0) {
        var total = p.reviews.reduce(function(sum, r) { return sum + r.rating; }, 0);
        p.rating = Math.round((total / p.reviews.length) * 10) / 10;
    }
    if (p.rating === undefined) p.rating = 0;
    return p;
});

let cart = JSON.parse(localStorage.getItem('chronos_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('chronos_wishlist')) || [];
let currentProduct = null;
let selectedColor = null;
let currentCategory = 'all';
let currentSearch = '';

function init() {
    renderProducts();
    updateCartBadge();
    updateWishlistBadge();
    setupEventListeners();
    setupScrollEffects();
}

function renderProducts() {
    var grid = document.getElementById('productsGrid');
    if (!grid) return;

    var filtered = products.filter(function(p) {
        var matchCategory = currentCategory === 'all' || p.category === currentCategory;
        var matchSearch = currentSearch === '' ||
            p.name.toLowerCase().indexOf(currentSearch) !== -1 ||
            p.brand.toLowerCase().indexOf(currentSearch) !== -1 ||
            p.description.toLowerCase().indexOf(currentSearch) !== -1;
        return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="product-empty">No se encontraron productos</div>';
        return;
    }

    var html = '';
    for (var i = 0; i < filtered.length; i++) {
        var product = filtered[i];
        var isWishlist = wishlist.indexOf(product.id) > -1;
        var wishlistFill = isWishlist ? 'currentColor' : 'none';
        var wishlistClass = 'product-wishlist ' + (isWishlist ? 'active' : '');
        
        html += '<article class="product-card" role="listitem" data-id="' + product.id + '" style="animation-delay: ' + (i * 0.1) + 's">';
        html += '<div class="product-image" onclick="openProductModal(' + product.id + ')">';
        html += '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">';
        html += '<button class="quick-view-btn" onclick="event.stopPropagation(); openQuickView(' + product.id + ')">Vista rapida</button>';
        html += '<button class="' + wishlistClass + '" onclick="event.stopPropagation(); toggleWishlist(' + product.id + ')" aria-label="Favorito">';
        html += '<svg viewBox="0 0 24 24" fill="' + wishlistFill + '" stroke="currentColor" stroke-width="1.5">';
        html += '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>';
        html += '</svg></button></div>';
        html += '<div class="product-info">';
        html += '<span class="product-brand">' + product.brand + '</span>';
        html += '<h3 class="product-name" onclick="openProductModal(' + product.id + ')">' + product.name + '</h3>';
        html += '<div class="product-colors">';
        for (var j = 0; j < product.colors.length; j++) {
            html += '<span class="color-dot" style="background:' + product.colors[j].hex + '" title="' + product.colors[j].name + '"></span>';
        }
        html += '</div>';
        html += '<div class="product-price">€' + product.price.toLocaleString() + '</div>';
        html += '<div class="product-actions">';
        html += '<button class="btn btn-outline" onclick="event.stopPropagation(); addToCart(' + product.id + ')">Añadir al carrito</button>';
        html += '</div></div></article>';
    }
    
    grid.innerHTML = html;
}

function setupEventListeners() {
    var cartBtn = document.getElementById('cartBtn');
    var closeCart = document.getElementById('closeCart');
    var cartOverlay = document.getElementById('cartOverlay');
    var checkoutBtn = document.getElementById('checkoutBtn');
    var closeCheckout = document.getElementById('closeCheckout');
    var closeProductModal = document.getElementById('closeProductModal');
    var closeQuickView = document.getElementById('closeQuickView');
    var searchInput = document.getElementById('searchInput');
    var searchClear = document.getElementById('searchClear');
    var menuBtn = document.getElementById('menuBtn');
    var navLinks = document.getElementById('navLinks');
    var scrollTopBtn = document.getElementById('scrollTopBtn');
    var stickyAddToCart = document.getElementById('stickyAddToCart');
    var closeWishlist = document.getElementById('closeWishlist');
    var wishlistBtn = document.getElementById('wishlistBtn');
    var toggleFilters = document.getElementById('toggleFilters');
    var closeFilters = document.getElementById('closeFilters');
    var applyFilters = document.getElementById('applyFilters');
    var filtersOverlay = document.getElementById('filtersOverlay');
    var accountBtn = document.getElementById('accountBtn');

    if (cartBtn) cartBtn.addEventListener('click', toggleCart);
    if (closeCart) closeCart.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);
    if (checkoutBtn) checkoutBtn.addEventListener('click', openCheckout);
    if (closeCheckout) closeCheckout.addEventListener('click', closeCheckoutModal);
    if (closeProductModal) closeProductModal.addEventListener('click', closeProductModalFunc);
    if (closeQuickView) closeQuickView.addEventListener('click', closeQuickViewFunc);
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            currentSearch = e.target.value.toLowerCase();
            renderProducts();
            if (searchClear) searchClear.hidden = !e.target.value;
        });
    }
    
    if (searchClear) {
        searchClear.addEventListener('click', function() {
            var searchInput = document.getElementById('searchInput');
            if (searchInput) searchInput.value = '';
            currentSearch = '';
            renderProducts();
            searchClear.hidden = true;
        });
    }
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('active');
            menuBtn.setAttribute('aria-expanded', navLinks.classList.contains('active'));
        });
    }

    var modalAddToCart = document.getElementById('modal-add-to-cart');
    if (modalAddToCart) {
        modalAddToCart.addEventListener('click', function() {
            if (currentProduct) addToCart(currentProduct.id);
        });
    }

    var modalWishlistBtn = document.getElementById('modal-wishlist-btn');
    if (modalWishlistBtn) {
        modalWishlistBtn.addEventListener('click', function() {
            if (currentProduct) toggleWishlist(currentProduct.id);
        });
    }

    var btnWriteReview = document.getElementById('btnWriteReview');
    if (btnWriteReview) {
        btnWriteReview.addEventListener('click', openReviewModal);
    }

    var closeReviewModal = document.getElementById('closeReviewModal');
    if (closeReviewModal) {
        closeReviewModal.addEventListener('click', closeReviewModalFunc);
    }

    var reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', submitReview);
    }

    // Star rating
    var stars = document.querySelectorAll('.star-rating .star');
    var selectedRating = 0;
    if (stars.length > 0) {
        stars.forEach(function(star) {
            star.addEventListener('mouseenter', function() {
                var rating = parseInt(this.dataset.rating);
                stars.forEach(function(s, i) {
                    s.innerHTML = i < rating ? '&#9733;' : '&#9734;';
                    s.classList.toggle('active', i < rating);
                });
            });
            star.addEventListener('mouseleave', function() {
                stars.forEach(function(s, i) {
                    s.innerHTML = i < selectedRating ? '&#9733;' : '&#9734;';
                    s.classList.toggle('active', i < selectedRating);
                });
            });
            star.addEventListener('click', function() {
                selectedRating = parseInt(this.dataset.rating);
                stars.forEach(function(s, i) {
                    s.innerHTML = i < selectedRating ? '&#9733;' : '&#9734;';
                    s.classList.toggle('active', i < selectedRating);
                });
            });
        });
    }

    var quickViewAddToCart = document.getElementById('quickViewAddToCart');
    if (quickViewAddToCart) {
        quickViewAddToCart.addEventListener('click', function() {
            if (currentProduct) addToCart(currentProduct.id);
        });
    }
    
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    if (stickyAddToCart) {
        stickyAddToCart.addEventListener('click', function() {
            if (currentProduct) addToCart(currentProduct.id);
        });
    }
    
    if (wishlistBtn) wishlistBtn.addEventListener('click', toggleWishlistSidebar);
    if (closeWishlist) closeWishlist.addEventListener('click', toggleWishlistSidebar);
    if (toggleFilters) toggleFilters.addEventListener('click', openFiltersSidebar);
    if (closeFilters) closeFilters.addEventListener('click', closeFiltersSidebar);
    if (applyFilters) applyFilters.addEventListener('click', applyAdvancedFilters);
    if (filtersOverlay) filtersOverlay.addEventListener('click', closeFiltersSidebar);
    if (accountBtn) accountBtn.addEventListener('click', openAccountModal);

    var filterBtns = document.querySelectorAll('.filter-btn');
    for (var i = 0; i < filterBtns.length; i++) {
        filterBtns[i].addEventListener('click', function() {
            var btns = document.querySelectorAll('.filter-btn');
            for (var j = 0; j < btns.length; j++) {
                btns[j].classList.remove('active');
                btns[j].setAttribute('aria-pressed', 'false');
            }
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            currentCategory = this.dataset.category;
            renderProducts();
        });
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

function setupScrollEffects() {
    var header = document.getElementById('header');
    var scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', function() {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
        }
    });
}

function addToCart(productId) {
    var product = products.find(function(p) { return p.id === productId; });
    if (!product) return;

    var existing = cart.find(function(item) { return item.id === productId; });
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: product.id, name: product.name, brand: product.brand, price: product.price, image: product.image, quantity: 1 });
    }

    saveCart();
    updateCartBadge();
    showToast('Producto añadido al carrito');
}

function removeFromCart(productId) {
    cart = cart.filter(function(item) { return item.id !== productId; });
    saveCart();
    updateCartBadge();
    renderCart();
}

function updateQuantity(productId, delta) {
    var item = cart.find(function(item) { return item.id === productId; });
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    updateCartBadge();
    renderCart();
}

function saveCart() {
    localStorage.setItem('chronos_cart', JSON.stringify(cart));
}

function updateCartBadge() {
    var badge = document.getElementById('cartBadge');
    if (badge) {
        var total = cart.reduce(function(sum, item) { return sum + item.quantity; }, 0);
        badge.textContent = total;
        badge.hidden = total === 0;
    }
}

function renderCart() {
    var cartItems = document.getElementById('cartItems');
    var cartTotal = document.getElementById('cartTotal');
    var checkoutTotal = document.getElementById('checkoutTotal');

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Tu carrito esta vacio</div>';
    } else {
        var html = '';
        for (var i = 0; i < cart.length; i++) {
            var item = cart[i];
            html += '<div class="cart-item" role="listitem">';
            html += '<img src="' + item.image + '" alt="' + item.name + '" class="cart-item-image">';
            html += '<div class="cart-item-details">';
            html += '<h4 class="cart-item-name">' + item.name + '</h4>';
            html += '<p class="cart-item-price">€' + item.price.toLocaleString() + '</p>';
            html += '<div class="cart-item-controls">';
            html += '<button class="qty-btn" onclick="updateQuantity(' + item.id + ', -1)" aria-label="Disminuir">-</button>';
            html += '<span>' + item.quantity + '</span>';
            html += '<button class="qty-btn" onclick="updateQuantity(' + item.id + ', 1)" aria-label="Aumentar">+</button>';
            html += '</div></div>';
            html += '<button class="cart-item-remove" onclick="removeFromCart(' + item.id + ')" aria-label="Eliminar">×</button>';
            html += '</div>';
        }
        cartItems.innerHTML = html;
    }

    var total = cart.reduce(function(sum, item) { return sum + (item.price * item.quantity); }, 0);
    if (cartTotal) cartTotal.textContent = '€' + total.toLocaleString();
    if (checkoutTotal) checkoutTotal.textContent = '€' + total.toLocaleString();
}

function toggleCart() {
    var sidebar = document.getElementById('cartSidebar');
    var overlay = document.getElementById('cartOverlay');

    if (sidebar) {
        var isOpen = sidebar.classList.toggle('open');
        sidebar.setAttribute('aria-hidden', !isOpen);
        if (overlay) overlay.classList.toggle('open', isOpen);
        if (isOpen) renderCart();
    }
}

function toggleWishlist(productId) {
    var index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Eliminado de favoritos');
    } else {
        wishlist.push(productId);
        showToast('Añadido a favoritos');
    }

    localStorage.setItem('chronos_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
    renderProducts();
    renderWishlist();
}

function updateWishlistBadge() {
    var badge = document.getElementById('wishlistBadge');
    if (badge) {
        badge.textContent = wishlist.length;
        badge.hidden = wishlist.length === 0;
    }
}

function toggleWishlistSidebar() {
    var sidebar = document.getElementById('wishlistSidebar');
    var overlay = document.getElementById('cartOverlay');

    if (sidebar) {
        var isOpen = sidebar.classList.toggle('open');
        sidebar.setAttribute('aria-hidden', !isOpen);
        if (overlay) overlay.classList.toggle('open', isOpen);
        if (isOpen) renderWishlist();
    }
}

function renderWishlist() {
    var wishlistItems = document.getElementById('wishlistItems');
    if (!wishlistItems) return;

    var items = products.filter(function(p) { return wishlist.indexOf(p.id) > -1; });

    if (items.length === 0) {
        wishlistItems.innerHTML = '<div class="cart-empty">No tienes favoritos</div>';
    } else {
        var html = '';
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            html += '<div class="wishlist-item" role="listitem">';
            html += '<img src="' + item.image + '" alt="' + item.name + '" class="wishlist-item-image">';
            html += '<div class="wishlist-item-details">';
            html += '<h4>' + item.name + '</h4>';
            html += '<p class="wishlist-item-price">€' + item.price.toLocaleString() + '</p>';
            html += '</div>';
            html += '<button class="wishlist-item-remove" onclick="toggleWishlist(' + item.id + ')" aria-label="Eliminar">×</button>';
            html += '</div>';
        }
        wishlistItems.innerHTML = html;
    }
}

function openCheckout() {
    var cartSidebar = document.getElementById('cartSidebar');
    var checkoutModal = document.getElementById('checkoutModal');

    if (cartSidebar) cartSidebar.classList.remove('open');
    if (checkoutModal) {
        checkoutModal.classList.add('open');
        checkoutModal.setAttribute('aria-hidden', 'false');
        renderCart();
    }
}

function closeCheckoutModal() {
    var checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.classList.remove('open');
        checkoutModal.setAttribute('aria-hidden', 'true');
    }
}

function processCheckout(e) {
    e.preventDefault();

    var total = cart.reduce(function(sum, item) { return sum + (item.price * item.quantity); }, 0);
    var confirmationTotal = document.getElementById('confirmationTotal');
    if (confirmationTotal) confirmationTotal.textContent = '€' + total.toLocaleString();

    closeCheckoutModal();
    var confirmationModal = document.getElementById('confirmationModal');
    if (confirmationModal) {
        confirmationModal.classList.add('open');
        confirmationModal.setAttribute('aria-hidden', 'false');
    }

    cart = [];
    saveCart();
    updateCartBadge();
}

function closeConfirmation() {
    var confirmationModal = document.getElementById('confirmationModal');
    if (confirmationModal) {
        confirmationModal.classList.remove('open');
        confirmationModal.setAttribute('aria-hidden', 'true');
    }
}

function viewOrders() {
    showToast('Funcionalidad de pedidos en desarrollo');
    closeConfirmation();
}

function openProductModal(productId) {
    var product = products.find(function(p) { return p.id === productId; });
    if (!product) return;

    currentProduct = product;
    selectedColor = product.colors[0];

    var modal = document.getElementById('productModal');
    if (!modal) return;

    document.getElementById('modal-product-image').src = product.image;
    document.getElementById('modal-product-image').alt = product.name;
    document.getElementById('modal-product-brand').textContent = product.brand;
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-price').textContent = '€' + product.price.toLocaleString();
    document.getElementById('modal-product-description').textContent = product.description;
    
    var stockText = product.stock > 0 ? 'En stock (' + product.stock + ')' : 'Agotado';
    document.getElementById('modal-product-stock').textContent = stockText;
    var stockClass = product.stock > 0 ? 'in-stock' : 'out-of-stock';
    document.getElementById('modal-product-stock').className = 'product-modal-stock ' + stockClass;

    var colorsContainer = document.getElementById('modal-product-colors');
    if (colorsContainer) {
        var colorsHtml = '';
        for (var i = 0; i < product.colors.length; i++) {
            colorsHtml += '<span class="color-option' + (i === 0 ? ' selected' : '') + '" style="background:' + product.colors[i].hex + '" title="' + product.colors[i].name + '" onclick="selectColor(' + i + ')"></span>';
        }
        colorsContainer.innerHTML = colorsHtml;
    }

    var featuresList = document.getElementById('modal-product-features');
    if (featuresList) {
        var featuresHtml = '';
        for (var j = 0; j < product.features.length; j++) {
            featuresHtml += '<li>' + product.features[j] + '</li>';
        }
        featuresList.innerHTML = featuresHtml;
    }

    var ratingContainer = document.getElementById('modal-product-rating');
    if (ratingContainer) {
        var starsFull = '\u2605'.repeat(Math.floor(product.rating));
        var starsEmpty = '\u2606'.repeat(5 - Math.floor(product.rating));
        ratingContainer.innerHTML = '<span class="rating-stars">' + starsFull + starsEmpty + '</span> <span class="rating-count">(' + product.rating + ')</span>';
    }

    renderReviews(product);

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function selectColor(index) {
    if (!currentProduct) return;
    selectedColor = currentProduct.colors[index];
    var options = document.querySelectorAll('.color-option');
    for (var i = 0; i < options.length; i++) {
        options[i].classList.toggle('selected', i === index);
    }
}

function closeProductModalFunc() {
    var modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }
}

function openQuickView(productId) {
    var product = products.find(function(p) { return p.id === productId; });
    if (!product) return;

    var modal = document.getElementById('quickViewModal');
    if (!modal) return;

    document.getElementById('quickViewImg').src = product.image;
    document.getElementById('quickViewImg').alt = product.name;
    document.getElementById('quickViewBrand').textContent = product.brand;
    document.getElementById('quickViewName').textContent = product.name;
    document.getElementById('quickViewPrice').textContent = '€' + product.price.toLocaleString();
    document.getElementById('quickViewDesc').textContent = product.description;

    var colorsContainer = document.getElementById('quickViewColors');
    if (colorsContainer) {
        var colorsHtml = '';
        for (var i = 0; i < product.colors.length; i++) {
            colorsHtml += '<span class="color-dot" style="background:' + product.colors[i].hex + '" title="' + product.colors[i].name + '"></span>';
        }
        colorsContainer.innerHTML = colorsHtml;
    }

    currentProduct = product;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeQuickViewFunc() {
    var modal = document.getElementById('quickViewModal');
    if (modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }
}

function openProductModalFromQuickView() {
    closeQuickViewFunc();
    if (currentProduct) openProductModal(currentProduct.id);
}

function openReviewModal() {
    if (!currentProduct) return;
    var modal = document.getElementById('reviewModal');
    var productName = document.getElementById('reviewProductName');
    if (modal && productName) {
        productName.textContent = 'Reseña para: ' + currentProduct.name;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    }
}

function closeReviewModalFunc() {
    var modal = document.getElementById('reviewModal');
    if (modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.getElementById('reviewForm').reset();
        selectedRating = 0;
        var stars = document.querySelectorAll('.star-rating .star');
        stars.forEach(function(s) {
            s.innerHTML = '&#9734;';
            s.classList.remove('active');
        });
    }
}

function submitReview(e) {
    e.preventDefault();
    if (!currentProduct || selectedRating === 0) {
        showToast('Por favor, selecciona una valoración', 'error');
        return;
    }

    var name = document.getElementById('reviewName').value.trim();
    var comment = document.getElementById('reviewComment').value.trim();

    if (!name || !comment) {
        showToast('Por favor, completa todos los campos', 'error');
        return;
    }

    var today = new Date();
    var date = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');

    var review = {
        name: name,
        rating: selectedRating,
        comment: comment,
        date: date
    };

    var product = products.find(function(p) { return p.id === currentProduct.id; });
    if (product) {
        if (!product.reviews) product.reviews = [];
        product.reviews.push(review);
        product.rating = Math.round((product.reviews.reduce(function(sum, r) { return sum + r.rating; }, 0) / product.reviews.length) * 10) / 10;
        localStorage.setItem('chronos_products', JSON.stringify(products));
        renderReviews(product);
        closeReviewModalFunc();
        showToast('Reseña enviada correctamente', 'success');
    }
}

function renderReviews(product) {
    var reviewsList = document.getElementById('modal-reviews-list');
    if (!reviewsList) return;

    if (!product.reviews || product.reviews.length === 0) {
        reviewsList.innerHTML = '<div class="review-empty">No hay reseñas todavia</div>';
        return;
    }

    var html = '';
    for (var i = 0; i < product.reviews.length; i++) {
        var r = product.reviews[i];
        var starsFull = '\u2605'.repeat(r.rating);
        var starsEmpty = '\u2606'.repeat(5 - r.rating);
        html += '<div class="review-item">';
        html += '<div class="review-header">';
        html += '<span class="review-name">' + r.name + '</span>';
        html += '<span class="review-rating">' + starsFull + starsEmpty + '</span>';
        html += '</div>';
        html += '<p class="review-comment">' + r.comment + '</p>';
        html += '<span class="review-date">' + r.date + '</span>';
        html += '</div>';
    }
    reviewsList.innerHTML = html;
}

function openAccountModal() {
    var modal = document.getElementById('accountModal');
    var content = document.getElementById('accountContent');
    if (!modal || !content) return;

    content.innerHTML = '' +
        '<button class="close-modal" onclick="closeAccountModal()" aria-label="Cerrar">&times;</button>' +
        '<h2>Mi Cuenta</h2>' +
        '<div class="account-section">' +
        '<h3>Pedidos recientes</h3>' +
        '<p>No tienes pedidos aun.</p>' +
        '</div>' +
        '<div class="account-section">' +
        '<h3>Favoritos</h3>' +
        '<p>Tienes ' + wishlist.length + ' productos en favoritos.</p>' +
        '</div>';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeAccountModal() {
    var modal = document.getElementById('accountModal');
    if (modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }
}

function openFiltersSidebar() {
    var sidebar = document.getElementById('filtersSidebar');
    var overlay = document.getElementById('filtersOverlay');
    if (sidebar) {
        sidebar.classList.add('open');
        if (overlay) overlay.classList.add('open');
    }
}

function closeFiltersSidebar() {
    var sidebar = document.getElementById('filtersSidebar');
    var overlay = document.getElementById('filtersOverlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
}

function applyAdvancedFilters() {
    var priceMin = document.getElementById('priceMin') ? document.getElementById('priceMin').value : '';
    var priceMax = document.getElementById('priceMax') ? document.getElementById('priceMax').value : '';

    var filtered = products;

    if (priceMin) filtered = filtered.filter(function(p) { return p.price >= parseInt(priceMin); });
    if (priceMax) filtered = filtered.filter(function(p) { return p.price <= parseInt(priceMax); });

    var grid = document.getElementById('productsGrid');
    if (grid) {
        var html = '';
        for (var i = 0; i < filtered.length; i++) {
            var product = filtered[i];
            html += '<article class="product-card" role="listitem" data-id="' + product.id + '">';
            html += '<div class="product-image" onclick="openProductModal(' + product.id + ')">';
            html += '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">';
            html += '</div>';
            html += '<div class="product-info">';
            html += '<span class="product-brand">' + product.brand + '</span>';
            html += '<h3 class="product-name">' + product.name + '</h3>';
            html += '<div class="product-price">€' + product.price.toLocaleString() + '</div>';
            html += '</div></article>';
        }
        grid.innerHTML = html;
    }

    closeFiltersSidebar();
}

function showToast(message, type) {
    type = type || 'success';
    var toast = document.getElementById('toast');
    var toastMessage = document.getElementById('toastMessage');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.className = 'toast ' + type + ' active';
    setTimeout(function() {
        if (toast) toast.classList.remove('active');
    }, 3000);
}

function closeAllModals() {
    closeProductModalFunc();
    closeQuickViewFunc();
    closeCheckoutModal();
    closeConfirmation();
    closeAccountModal();
    var cartSidebar = document.getElementById('cartSidebar');
    var wishlistSidebar = document.getElementById('wishlistSidebar');
    var overlay = document.getElementById('cartOverlay');
    if (cartSidebar) cartSidebar.classList.remove('open');
    if (wishlistSidebar) wishlistSidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
}

document.addEventListener('DOMContentLoaded', init);
