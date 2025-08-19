// Global Variables
let currentUser = null;
let cart = [];
let wishlist = [];
let products = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadProducts();
    setupEventListeners();
    startCountdown();
});

// Initialize Application
function initializeApp() {
    setTimeout(() => {
        const loadingScreen = document.querySelector('.loading-screen');
        loadingScreen.classList.add('hidden');
    }, 2000);
    loadUserData();
    updateCartCount();
    updateWishlistCount();
}

// Setup Event Listeners
function setupEventListeners() {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // User Modal
    const userBtn = document.getElementById('userBtn');
    const userModal = document.getElementById('userModal');
    const closeModal = document.querySelector('.close');

    userBtn.addEventListener('click', () => {
        userModal.style.display = 'block';
    });

    closeModal.addEventListener('click', () => {
        userModal.style.display = 'none';
    });

    // Cart Sidebar
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.querySelector('.close-cart');

    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('open');
    });

    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });

    // Auth Forms
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
}

// User Authentication
function handleLogin(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;

    if (email && password) {
        currentUser = { id: 1, name: email.split('@')[0], email: email };
        saveUserData();
        document.getElementById('userModal').style.display = 'none';
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Please fill in all fields!', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelectorAll('input[type="email"]')[0].value;
    const password = e.target.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = e.target.querySelectorAll('input[type="password"]')[1].value;

    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }

    currentUser = { id: Date.now(), name: name, email: email };
    saveUserData();
    document.getElementById('userModal').style.display = 'none';
    showNotification('Registration successful!', 'success');
}

// Product Management
function loadProducts() {
    const mockProducts = [
        {
            id: 1,
            name: "Men's Classic T-Shirt",
            category: "men",
            price: 29.99,
            originalPrice: 39.99,
            image: "https://via.placeholder.com/300x400/8b5cf6/ffffff?text=Men's+T-Shirt",
            rating: 4.5,
            reviews: 128,
            isNew: true,
            isSale: true,
            discount: 25
        },
        {
            id: 2,
            name: "Women's Elegant Dress",
            category: "women",
            price: 89.99,
            originalPrice: 119.99,
            image: "https://via.placeholder.com/300x400/a855f7/ffffff?text=Women's+Dress",
            rating: 4.8,
            reviews: 95,
            isNew: true,
            isSale: false,
            discount: 0
        },
        {
            id: 3,
            name: "Children's Comfortable Jeans",
            category: "children",
            price: 24.99,
            originalPrice: 34.99,
            image: "https://via.placeholder.com/300x400/c4b5fd/ffffff?text=Children's+Jeans",
            rating: 4.3,
            reviews: 67,
            isNew: false,
            isSale: true,
            discount: 29
        }
    ];

    products = mockProducts;
    displayProducts(products);
}

function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.isNew ? '<div class="product-badge">New</div>' : ''}
            ${product.isSale ? '<div class="product-badge" style="background: #ef4444;">Sale</div>' : ''}
        </div>
        <div class="product-content">
            <div class="product-category">${product.category}</div>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
    return card;
}

// Cart Management
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCartData();
    updateCartCount();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`, 'success');
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #c4b5fd; padding: 2rem;">Your cart is empty</p>';
        cartTotal.textContent = '$0.00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemElement = document.createElement('div');
        itemElement.style.cssText = `
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 1rem;
            border-bottom: 1px solid rgba(139, 92, 246, 0.2);
        `;
        
        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
            <div style="flex: 1;">
                <h4 style="color: #ffffff; margin-bottom: 0.5rem;">${item.name}</h4>
                <p style="color: #8b5cf6; font-weight: 600;">$${item.price.toFixed(2)}</p>
            </div>
            <span style="color: #ffffff;">x${item.quantity}</span>
        `;
        
        cartItems.appendChild(itemElement);
    });
    
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Wishlist Management
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = wishlist.find(item => item.id === productId);
    
    if (!existingItem) {
        wishlist.push(product);
        saveWishlistData();
        updateWishlistCount();
        showNotification(`${product.name} added to wishlist!`, 'success');
    } else {
        showNotification('Item already in wishlist!', 'info');
    }
}

function updateWishlistCount() {
    const wishlistCount = document.getElementById('wishlistCount');
    wishlistCount.textContent = wishlist.length;
}

// Utility Functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        background: ${type === 'success' ? 'linear-gradient(45deg, #10b981, #059669)' : 
                    type === 'error' ? 'linear-gradient(45deg, #ef4444, #dc2626)' : 
                    'linear-gradient(45deg, #8b5cf6, #a855f7)'};
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function startCountdown() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endDate.getTime() - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Data Persistence
function saveUserData() {
    localStorage.setItem('user', JSON.stringify(currentUser));
}

function loadUserData() {
    const userData = localStorage.getItem('user');
    if (userData) {
        currentUser = JSON.parse(userData);
    }
}

function saveCartData() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartData() {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
        cart = JSON.parse(cartData);
        updateCartCount();
        updateCartDisplay();
    }
}

function saveWishlistData() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function loadWishlistData() {
    const wishlistData = localStorage.getItem('wishlist');
    if (wishlistData) {
        wishlist = JSON.parse(wishlistData);
        updateWishlistCount();
    }
}

// Load saved data on startup
loadCartData();
loadWishlistData(); 