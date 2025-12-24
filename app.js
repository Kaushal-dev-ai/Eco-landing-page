// Product Data (Simulated)
const products = [
    {
        id: 1,
        name: "Bamboo Toothbrush Set",
        price: 12.00,
        image: "https://images.unsplash.com/photo-1629198727535-c3359d5e305e?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Insulated Steel Bottle",
        price: 24.50,
        image: "https://images.unsplash.com/photo-1610931259587-d4fa24b1e550?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Organic Cotton Tote",
        price: 15.00,
        image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=200&auto=format&fit=crop"
    }
];

// State
let cart = JSON.parse(localStorage.getItem('ecoCart')) || [];

// DOM Elements
const cartBtn = document.getElementById('cartToggle');
const closeCartBtn = document.getElementById('closeCart');
const cartOverlay = document.getElementById('cartOverlay');
const body = document.body;
const cartItemsContainer = document.getElementById('cartItems');
const cartCountElements = document.querySelectorAll('.cart-count, #cartCountHeader');
const cartTotalElement = document.getElementById('cartTotal');
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');

// --- Cart Logic ---

function updateCartUI() {
    // Update Counts
    const totalCount = cart.length;
    cartCountElements.forEach(el => el.textContent = totalCount);

    // Update Total
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalElement.textContent = '$' + total.toFixed(2);

    // Render Items
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your bag is empty. Start adding some eco-goodies!</div>';
    } else {
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="remove-item" onclick="removeFromCart(${index})">Remove</div>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }

    // Persist
    localStorage.setItem('ecoCart', JSON.stringify(cart));
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartUI();
        openCart();
    }
}

// Make globally available for onclick
window.removeFromCart = function (index) {
    cart.splice(index, 1);
    updateCartUI();
};

function openCart() {
    body.classList.add('cart-open');
}

function closeCart() {
    body.classList.remove('cart-open');
}

// Event Listeners
cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Add to Cart Buttons
document.querySelectorAll('.add-to-cart-btn-overlay').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const id = parseInt(btn.dataset.id);
        addToCart(id);
    });
});

// Mobile Menu
mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });
});

// Initialize
updateCartUI();
