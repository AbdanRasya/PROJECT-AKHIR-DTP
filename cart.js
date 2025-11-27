// ====== GLOBAL CART VARIABLE ======
let cartItems = [];

// ====== LOAD CART ======
function loadCart() {
    const saved = localStorage.getItem('cart');
    cartItems = saved ? JSON.parse(saved) : [];
    updateCartCount();
}

// ====== SAVE CART ======
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    updateCartCount();
}

// ====== UPDATE CART BADGE ======
function updateCartCount() {
    const total = cartItems.reduce((sum, item) => sum + item.qty, 0);
    const el = document.getElementById('cartCount');
    if (el) el.textContent = total;
}

// ====== RENDER CART ======
function renderCart() {
    const container = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');

    if (cartItems.length === 0) {
        container.innerHTML = '';
        emptyCart.classList.add('show');
        cartSummary.classList.remove('show');
        return;
    }

    emptyCart.classList.remove('show');
    cartSummary.classList.add('show');

    container.innerHTML = cartItems
        .map(
            item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>

            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
            </div>

            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span class="quantity">${item.qty}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>

                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    Hapus
                </button>
            </div>
        </div>
    `
        )
        .join('');

    updateCartSummary();
}

// ====== UPDATE QTY ======
function updateQuantity(productId, change) {
    const item = cartItems.find(i => i.id === productId);
    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        renderCart();
    }
}

// ====== REMOVE ITEM ======
function removeFromCart(productId) {
    cartItems = cartItems.filter(i => i.id !== productId);
    saveCart();
    renderCart();
    showToast("Produk dihapus dari keranjang");
}

// ====== SUMMARY ======
function updateCartSummary() {
    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const tax = subtotal * 0.1;
    const shipping = subtotal > 0 ? 5 : 0;
    const total = subtotal + tax + shipping;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// ====== CHECKOUT ======
function checkout() {
    if (cartItems.length === 0) {
        showToast("Keranjang masih kosong!");
        return;
    }

    showToast("Checkout berhasil!");

    setTimeout(() => {
        cartItems = [];
        saveCart();
        renderCart();

        setTimeout(() => {
            window.location.href = "ar.html";
        }, 1500);
    }, 1200);
}

// ====== TOAST ======
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// ====== INIT ======
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderCart();

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
});
