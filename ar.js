// Buat nyimpen data produk dan kategori
let allProducts = [];
let categories = [];
let selectedCategory = 'all';

// Buat ngambil data produk
async function fetchProducts() {
    try {
        const res = await fetch('https://fakestoreapi.com/products');
        allProducts = await res.json();
        return allProducts;
    } catch (err) {
        console.error('Gagal mengambil produk:', err);
        return [];
    }
}

// Buat ngambil kategori produk
async function fetchCategories() {
    try {
        const res = await fetch('https://fakestoreapi.com/products/categories');
        categories = await res.json();
        return categories;
    } catch (err) {
        console.error('Gagal mengambil kategori:', err);
        return [];
    }
}


function renderProducts(containerId, productList, limit = null) {
    const container = document.getElementById(containerId);

    if (productList.length === 0) {
        container.innerHTML = '<div class="loading">Memuat produk...</div>';
        return;
    }

    const productsToShow = limit ? productList.slice(0, limit) : productList;

    container.innerHTML = productsToShow
        .map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.title}</div>
                <div class="product-rating">
                    <span class="stars">${'⭐'.repeat(Math.round(product.rating.rate))}</span>
                    <span class="rating-count">(${product.rating.count})</span>
                </div>
                <div class="product-price">$${product.price}</div>

                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

// ====== RENDER CATEGORY FILTER ======
function renderCategories() {
    const container = document.getElementById('categoriesFilter');

    container.innerHTML = `
        <button class="category-btn ${selectedCategory === 'all' ? 'active' : ''}"
                onclick="filterByCategory('all')">
            Semua Produk
        </button>
        ${categories
            .map(
                cat => `
            <button class="category-btn ${selectedCategory === cat ? 'active' : ''}"
                    onclick="filterByCategory('${cat}')">
                ${cat}
            </button>
        `
            )
            .join('')}
    `;
}

// ====== FILTER BY CATEGORY ======
function filterByCategory(category) {
    selectedCategory = category;

    const filtered = category === 'all'
        ? allProducts
        : allProducts.filter(p => p.category === category);

    renderProducts('allProducts', filtered);
    renderCategories();
}

// ====== ADD TO CART ======
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const product = allProducts.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast();
}

// ====== UPDATE CART COUNT ======
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').textContent = total;
}

// ====== TOAST ======
function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ====== PAGE SWITCH ======
function showPage(pageName) {
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.remove('active');
    });

    if (pageName === 'home') {
        document.getElementById('homePage').classList.add('active');
    } else if (pageName === 'shop') {
        document.getElementById('shopPage').classList.add('active');
    }

    window.scrollTo(0, 0);
}

// ====== INIT ======
async function init() {
    document.getElementById('featuredProducts').innerHTML = '<div class="loading">Memuat produk...</div>';
    document.getElementById('allProducts').innerHTML = '<div class="loading">Memuat produk...</div>';

    await fetchProducts();
    await fetchCategories();

    renderProducts('featuredProducts', allProducts, 6);
    renderProducts('allProducts', allProducts);
    renderCategories();
    updateCartCount();
}

document.addEventListener('DOMContentLoaded', init);
