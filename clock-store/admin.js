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
        reviews: [
            { name: "Isabel P.", rating: 5, comment: "Una inversión que vale cada céntimo.", date: "2026-01-10" }
        ]
    }
];

let editingId = null;
let deleteTargetId = null;
let currentSearch = '';
let currentSort = 'name-asc';

function init() {
    renderProducts();
    updateDashboard();
    updateProductCount();
    setupEventListeners();
    loadReviews();
    populateReviewFilter();
}

function updateDashboard() {
    const totalProducts = products.length;
    const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);
    const totalValue = products.reduce((sum, p) => sum + (p.price * (p.stock || 0)), 0);
    const totalReviews = products.reduce((sum, p) => sum + (p.reviews ? p.reviews.length : 0), 0);

    const totalProductsEl = document.getElementById('totalProducts');
    const totalStockEl = document.getElementById('totalStock');
    const totalValueEl = document.getElementById('totalValue');
    const totalReviewsEl = document.getElementById('totalReviews');

    if (totalProductsEl) totalProductsEl.textContent = totalProducts;
    if (totalStockEl) totalStockEl.textContent = totalStock;
    if (totalValueEl) totalValueEl.textContent = '€' + totalValue.toLocaleString();
    if (totalReviewsEl) totalReviewsEl.textContent = totalReviews;
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');
    if (!grid) return;

    let filtered = products.filter(p => {
        if (!currentSearch) return true;
        const search = currentSearch.toLowerCase();
        return p.name.toLowerCase().includes(search) ||
               p.brand.toLowerCase().includes(search) ||
               p.category.toLowerCase().includes(search) ||
               (p.description && p.description.toLowerCase().includes(search));
    });

    filtered = sortProducts(filtered, currentSort);

    if (filtered.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.hidden = false;
        return;
    }

    if (emptyState) emptyState.hidden = true;

    grid.innerHTML = filtered.map(product => {
        const categoryLabels = { classic: 'Clásico', sport: 'Deportivo', luxury: 'Lujo' };
        const categoryLabel = categoryLabels[product.category] || product.category;
        const stockClass = product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock';
        const stockText = product.stock > 10 ? 'En stock' : product.stock > 0 ? `¡Solo ${product.stock}!` : 'Agotado';

        return `
            <div class="product-card" data-id="${product.id}">
                <div class="product-card-img">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <span class="product-card-category">${categoryLabel}</span>
                </div>
                <div class="product-card-body">
                    <span class="product-card-brand">${product.brand}</span>
                    <h3 class="product-card-name">${product.name}</h3>
                    <div class="product-card-price">€${product.price.toLocaleString()}</div>
                    <span class="product-card-stock ${stockClass}">${stockText}</span>
                    <div class="product-card-actions">
                        <button class="btn-edit-card" onclick="editProduct(${product.id})">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16">
                                <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-1.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                            </svg>
                            Editar
                        </button>
                        <button class="btn-delete-card" onclick="confirmDelete(${product.id})">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16">
                                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                            </svg>
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function sortProducts(productsArray, sortBy) {
    const sorted = [...productsArray];
    switch (sortBy) {
        case 'name-asc':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return sorted.sort((a, b) => b.name.localeCompare(a.name));
        case 'price-asc':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sorted.sort((a, b) => b.price - a.price);
        case 'stock-asc':
            return sorted.sort((a, b) => (a.stock || 0) - (b.stock || 0));
        case 'stock-desc':
            return sorted.sort((a, b) => (b.stock || 0) - (a.stock || 0));
        default:
            return sorted;
    }
}

function updateProductCount() {
    const count = document.getElementById('productCount');
    if (count) {
        const filtered = products.filter(p => {
            if (!currentSearch) return true;
            const search = currentSearch.toLowerCase();
            return p.name.toLowerCase().includes(search) ||
                   p.brand.toLowerCase().includes(search) ||
                   p.category.toLowerCase().includes(search);
        });
        count.textContent = `${filtered.length} producto${filtered.length !== 1 ? 's' : ''}`;
    }
}

function setupEventListeners() {
    const form = document.getElementById('productForm');
    const btnAddNew = document.getElementById('btnAddNew');
    const btnCloseForm = document.getElementById('btnCloseForm');
    const btnCancel = document.getElementById('btnCancel');
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const imageUrl = document.getElementById('image');
    const searchInput = document.getElementById('searchProducts');
    const clearSearch = document.getElementById('clearSearch');
    const sortSelect = document.getElementById('sortProducts');
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDeleteBtn = document.getElementById('confirmDelete');
    const deleteModal = document.getElementById('deleteModal');
    const navReviews = document.getElementById('navReviews');
    const reviewsSection = document.getElementById('reviewsSection');

    if (form) form.addEventListener('submit', saveProduct);
    if (btnAddNew) btnAddNew.addEventListener('click', () => openForm());
    if (btnCloseForm) btnCloseForm.addEventListener('click', closeForm);
    if (btnCancel) btnCancel.addEventListener('click', closeForm);

    if (dropZone && fileInput) {
        dropZone.addEventListener('click', () => fileInput.click());

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('dragover');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                handleImageUpload(file);
            }
        });

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) handleImageUpload(file);
        });
    }

    if (imageUrl) {
        imageUrl.addEventListener('input', (e) => {
            const url = e.target.value;
            if (url) showImagePreview(url);
        });
    }

    const removeImage = document.getElementById('removeImage');
    if (removeImage) {
        removeImage.addEventListener('click', () => {
            const imageUrl = document.getElementById('image');
            const preview = document.getElementById('imagePreview');
            if (imageUrl) imageUrl.value = '';
            if (preview) preview.hidden = true;
        });
    }

    document.querySelectorAll('.preset-img').forEach(img => {
        img.addEventListener('click', () => {
            const url = img.dataset.url;
            const imageInput = document.getElementById('image');
            if (imageInput) {
                imageInput.value = url;
                showImagePreview(url);
            }
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase();
            renderProducts();
            updateProductCount();
            if (clearSearch) clearSearch.hidden = !e.target.value;
        });
    }

    if (clearSearch) {
        clearSearch.addEventListener('click', () => {
            const searchInput = document.getElementById('searchProducts');
            if (searchInput) searchInput.value = '';
            currentSearch = '';
            renderProducts();
            updateProductCount();
            clearSearch.hidden = true;
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    if (cancelDelete) cancelDelete.addEventListener('click', closeDeleteModal);
    if (confirmDeleteBtn) confirmDeleteBtn.addEventListener('click', deleteProduct);
    if (deleteModal) {
        deleteModal.addEventListener('click', (e) => {
            if (e.target === deleteModal) closeDeleteModal();
        });
    }

    if (navReviews && reviewsSection) {
        navReviews.addEventListener('click', (e) => {
            e.preventDefault();
            reviewsSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDeleteModal();
            closeForm();
        }
    });
}

function showImagePreview(url) {
    const preview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    if (preview && previewImg && url) {
        previewImg.src = url;
        preview.hidden = false;
    }
}

function handleImageUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const imageUrl = document.getElementById('image');
        if (imageUrl) {
            imageUrl.value = e.target.result;
            showImagePreview(e.target.result);
        }
    };
    reader.readAsDataURL(file);
}

function openForm(productId = null) {
    const panel = document.getElementById('formPanel');
    const title = document.getElementById('formTitle');
    const form = document.getElementById('productForm');
    const imagePreview = document.getElementById('imagePreview');

    if (panel) panel.classList.add('open');

    if (productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        editingId = productId;
        if (title) title.textContent = 'Editar reloj';

        document.getElementById('productId').value = product.id;
        document.getElementById('name').value = product.name;
        document.getElementById('brand').value = product.brand;
        document.getElementById('price').value = product.price;
        document.getElementById('category').value = product.category;
        document.getElementById('stock').value = product.stock;
        document.getElementById('description').value = product.description || '';
        document.getElementById('features').value = product.features ? product.features.join('\n') : '';
        document.getElementById('colors').value = product.colors ? product.colors.map(c => `${c.name} ${c.hex}`).join('\n') : '';
        document.getElementById('image').value = product.image;

        if (product.image) showImagePreview(product.image);
    } else {
        editingId = null;
        if (title) title.textContent = 'Agregar reloj';
        if (form) form.reset();
        if (imagePreview) imagePreview.hidden = true;
    }
}

function closeForm() {
    const panel = document.getElementById('formPanel');
    const imagePreview = document.getElementById('imagePreview');
    if (panel) panel.classList.remove('open');
    editingId = null;
    if (imagePreview) imagePreview.hidden = true;
}

function saveProduct(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const brand = document.getElementById('brand').value.trim();
    const price = parseInt(document.getElementById('price').value);
    const category = document.getElementById('category').value;
    const stock = parseInt(document.getElementById('stock').value) || 0;
    const description = document.getElementById('description').value.trim();
    const featuresText = document.getElementById('features').value;
    const colorsText = document.getElementById('colors').value;
    const image = document.getElementById('image').value.trim();

    if (!name || !brand || !price || !category || !image) {
        showToast('Por favor, completa todos los campos requeridos', 'error');
        return;
    }

    const features = featuresText.split('\n').filter(f => f.trim() !== '');
    const colors = colorsText.split('\n').filter(c => c.trim() !== '').map(line => {
        const parts = line.trim().split(' ');
        const hex = parts.pop();
        const name = parts.join(' ');
        return { name, hex };
    });

    const productData = {
        name,
        brand,
        price,
        category,
        stock,
        description,
        features,
        colors,
        image,
        reviews: editingId ? (products.find(p => p.id === editingId)?.reviews || []) : []
    };

    if (editingId) {
        const index = products.findIndex(p => p.id === editingId);
        if (index > -1) {
            products[index] = { ...products[index], ...productData };
            showToast('Producto actualizado exitosamente', 'success');
        }
    } else {
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, ...productData });
        showToast('Producto agregado exitosamente', 'success');
    }

    saveProducts();
    renderProducts();
    updateDashboard();
    updateProductCount();
    populateReviewFilter();
    closeForm();
}

function editProduct(id) {
    openForm(id);
}

function confirmDelete(id) {
    deleteTargetId = id;
    const modal = document.getElementById('deleteModal');
    if (modal) modal.classList.add('active');
}

function closeDeleteModal() {
    const modal = document.getElementById('deleteModal');
    if (modal) modal.classList.remove('active');
    deleteTargetId = null;
}

function deleteProduct() {
    if (!deleteTargetId) return;

    products = products.filter(p => p.id !== deleteTargetId);
    saveProducts();
    renderProducts();
    updateDashboard();
    updateProductCount();
    loadReviews();
    populateReviewFilter();
    showToast('Producto eliminado', 'success');
    closeDeleteModal();
}

function saveProducts() {
    localStorage.setItem('chronos_products', JSON.stringify(products));
}

function populateReviewFilter() {
    const filterSelect = document.getElementById('filterReviewsProduct');
    if (!filterSelect) return;

    filterSelect.innerHTML = '<option value="all">Todos los productos</option>' +
        products.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
}

function loadReviews() {
    const reviewsList = document.getElementById('reviewsList');
    const emptyReviews = document.getElementById('emptyReviews');
    const filterSelect = document.getElementById('filterReviewsProduct');
    if (!reviewsList) return;

    const filterId = filterSelect ? filterSelect.value : 'all';

    const allReviews = [];
    products.forEach(product => {
        if (product.reviews) {
            product.reviews.forEach((review, reviewIndex) => {
                allReviews.push({
                    ...review,
                    productName: product.name,
                    productId: product.id,
                    reviewIndex
                });
            });
        }
    });

    let filteredReviews = allReviews;
    if (filterId !== 'all') {
        filteredReviews = allReviews.filter(r => r.productId === parseInt(filterId));
    }

    if (filteredReviews.length === 0) {
        reviewsList.innerHTML = '';
        if (emptyReviews) emptyReviews.hidden = false;
        return;
    }

    if (emptyReviews) emptyReviews.hidden = true;

    reviewsList.innerHTML = filteredReviews.map(review => `
        <div class="review-card">
            <div class="review-info">
                <strong>${review.name}</strong>
                <span class="review-product">en ${review.productName}</span>
                <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                <p>${review.comment}</p>
                <small>${review.date}</small>
            </div>
            <button class="review-delete" onclick="deleteReview(${review.productId}, ${review.reviewIndex})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="18" height="18">
                    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
            </button>
        </div>
    `).join('');
}

function deleteReview(productId, reviewIndex) {
    if (!confirm('¿Eliminar esta reseña?')) return;

    const product = products.find(p => p.id === productId);
    if (product && product.reviews) {
        product.reviews.splice(reviewIndex, 1);
        saveProducts();
        loadReviews();
        updateDashboard();
        showToast('Reseña eliminada', 'success');
    }
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.className = 'toast ' + type;
    toast.classList.add('active');
    setTimeout(() => toast.classList.remove('active'), 3000);
}

document.addEventListener('DOMContentLoaded', init);
