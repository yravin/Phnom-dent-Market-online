// ============================================
// AEON ONLINE SHOPPING - JAVASCRIPT
// ============================================

// Product Data
 const products = [
            {
                id: 10,
                name: "CARRORT",
                price: 2.00,
                unit: "per 500g",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20241224/1735026372-15252.jpg",
                category: "Meat & Poultry"
            },
            {
                id: 11,
                name: "ROMAIN LETTUCE",
                price: 1.50,
                unit: "per kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20250123/1737601269-Untitled-design-(9).webp",
                category: "Fresh Produce"
            },
            {
                id: 13,
                name: "Fresh Salmon Fillet",
                price: 35.90,
                unit: "per 500g",
                image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=500",
                category: "Seafood"
            },
            {
                id: 14,
                name: "BABY CORN",
                price: 1.90,
                unit: "per loaf",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20250123/1737600381-Untitled-design-(8).webp",
                category: "Bakery"
            },
            {
                id: 15,
                name: "LONG NAPA",
                price: 1.50,
                unit: "1Kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20241224/1735019547-16007.jpg",
                category: "Dairy & Eggs"
            },
            {
                id: 16,
                name: "BEEF TOMATO",
                price: 2.00,
                unit: "1Kg",
                image: "https://aeoncambodia.sgp1.digitaloceanspaces.com/image/products/20241224/1735019416-15253.jpg",
                category: "Beverages"
            },
            {
                id: 17,
                name: "Free Range Eggs",
                price: 9.90,
                unit: "per dozen",
                image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500",
                category: "Dairy & Eggs"
            },
            {
                id: 18,
                name: "Fresh Strawberries",
                price: 15.90,
                unit: "per 500g",
                image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=500",
                category: "Fresh Produce"
            }
        ];

        // Cart data
       let cart = [];
let searchTimeout;

document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    initScrollEffects();
    initHeroSlider();
    displayProducts();
    initSearch();
    initCartBadgeAnimation();
    loadCartFromStorage();

    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty. Add some products before checkout.');
        } else {
            alert('Thank you for your order! Your items will be delivered soon.');
            cart = [];
            updateCart();
            updateCartCount();
        }
    });

    // Initialize search results container
    initSearchResultsContainer();
});

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.querySelector('.search-bar button');

    if (searchInput) {
        // Real-time search on input
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const searchTerm = e.target.value.trim();
                if (searchTerm.length > 0) {
                    displaySearchResults(searchTerm);
                } else {
                    hideSearchResults();
                }
            }, 300);
        });

        // Search on Enter key
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        // Search on button click
        if (searchButton) {
            searchButton.addEventListener('click', performSearch);
        }

        // Close search results when clicking outside
        document.addEventListener('click', (event) => {
            const searchBar = document.querySelector('.search-bar');
            const searchResults = document.getElementById('searchResults');
            if (searchBar && searchResults && !searchBar.contains(event.target)) {
                hideSearchResults();
            }
        });
    }
}

function initSearchResultsContainer() {
    // Create search results container if it doesn't exist
    const searchBar = document.querySelector('.search-bar');
    if (searchBar && !document.getElementById('searchResults')) {
        const resultsContainer = document.createElement('div');
        resultsContainer.id = 'searchResults';
        resultsContainer.className = 'search-results-container';
        searchBar.appendChild(resultsContainer);
    }
}

function displaySearchResults(searchTerm) {
    const resultsContainer = document.getElementById('searchResults');
    if (!resultsContainer) return;
    
    const searchLower = searchTerm.toLowerCase();
    
    // Filter products
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower) ||
        product.unit.toLowerCase().includes(searchLower)
    );
    
    // Generate HTML for results
    let resultsHTML = '';
    
    if (filteredProducts.length > 0) {
        filteredProducts.forEach(product => {
            const highlightedName = highlightText(product.name, searchTerm);
            const highlightedCategory = highlightText(product.category, searchTerm);
            
            resultsHTML += `
                <div class="search-result-item" onclick="selectProduct(${product.id})">
                    <div class="search-result-image" style="background-image: url('${product.image}')"></div>
                    <div class="search-result-info">
                        <div class="search-result-title">${highlightedName}</div>
                        <div class="search-result-price">RM ${product.price.toFixed(2)}</div>
                        <div class="search-result-category">${highlightedCategory}</div>
                        <div class="search-result-unit">${product.unit}</div>
                    </div>
                    <i class="fas fa-chevron-right search-result-arrow"></i>
                </div>
            `;
        });
        
        // Add view all results option
        resultsHTML += `
            <div class="search-result-item search-view-all" onclick="viewAllSearchResults('${searchTerm}')">
                <div class="search-view-all-content">
                    <i class="fas fa-search me-2"></i>View all ${filteredProducts.length} results for "${searchTerm}"
                </div>
            </div>
        `;
    } else {
        resultsHTML = `
            <div class="search-no-results">
                <div class="search-no-results-icon">
                    <i class="fas fa-search fa-2x"></i>
                </div>
                <div class="search-no-results-text">
                    <h6>No products found</h6>
                    <p>We couldn't find any products matching "${searchTerm}"</p>
                    <p class="small">Try searching for something else</p>
                </div>
            </div>
        `;
    }
    
    resultsContainer.innerHTML = resultsHTML;
    resultsContainer.style.display = 'block';
}

function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<span class="search-highlight">$1</span>');
}

function hideSearchResults() {
    const resultsContainer = document.getElementById('searchResults');
    if (resultsContainer) {
        resultsContainer.style.display = 'none';
    }
}

function selectProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Clear search
        document.getElementById('searchInput').value = product.name;
        
        // Hide results
        hideSearchResults();
        
        // Add product to cart or show product details
        addToCart(productId);
    }
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.trim();
    if (searchTerm) {
        // Hide dropdown
        hideSearchResults();
        
        // Filter and display products
        displayFilteredProducts(searchTerm);
        
        // Update page title
        document.title = `Search: ${searchTerm} - Khmer Market`;
    }
}

function displayFilteredProducts(searchTerm) {
    const container = document.getElementById('productsContainer');
    const searchLower = searchTerm.toLowerCase();
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower) ||
        product.unit.toLowerCase().includes(searchLower)
    );
    
    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4>No products found</h4>
                <p class="text-muted">We couldn't find any products matching "${searchTerm}"</p>
                <button class="btn btn-outline-primary" onclick="clearSearch()">
                    <i class="fas fa-times me-2"></i>Clear Search
                </button>
            </div>
        `;
        return;
    }
    
    let productsHTML = `
        <div class="col-12 mb-4">
            <div class="search-results-header">
                <h4 class="mb-2">Search Results for "${searchTerm}"</h4>
                <p class="text-muted mb-3">Found ${filteredProducts.length} products</p>
                <button class="btn btn-sm btn-outline-secondary mb-3" onclick="clearSearch()">
                    <i class="fas fa-times me-1"></i>Clear Search
                </button>
            </div>
        </div>
    `;
    
    filteredProducts.forEach(product => {
        productsHTML += `
            <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div class="product-card">
                    <div class="product-image clickable-image" 
                         style="background-image: url('${product.image}')"
                         onclick="window.location.href='cart.html?id=${product.id}'"
                         title="View ${product.name} in cart">
                    </div>
                    
                    <div class="product-info">
                        <h3 class="product-title clickable-title" 
                            onclick="window.location.href='cart.html?id=${product.id}'"
                            title="View ${product.name} in cart">
                            ${product.name}
                        </h3>
                        
                        <div class="product-price">Price: $${product.price.toFixed(2)}</div>
                        <div class="product-unit">Unit: ${product.unit}</div>
                        <div class="product-category">Category: ${product.category}</div>
                        
                        <div class="product-actions mt-3">
                            <div class="quantity-selector mb-2">
                                <button class="quantity-btn minus" onclick="decreaseQuantity(${product.id})">-</button>
                                <input type="text" class="quantity-input" id="quantity-${product.id}" value="0" readonly>
                                <button class="quantity-btn plus" onclick="increaseQuantity(${product.id})">+</button>
                            </div>
                            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus me-1"></i>Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = productsHTML;
}

function viewAllSearchResults(searchTerm) {
    document.getElementById('searchInput').value = searchTerm;
    performSearch();
    hideSearchResults();
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.title = 'Khmer Market Online Shopping';
    displayProducts(); // Reload all products
}

// ============================================
// ANIMATIONS
// ============================================
function initAnimations() {
    const observerOptions = { threshold: 0.50, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    setTimeout(() => {
        const animatedElements = document.querySelectorAll('.product-card, .category-item, .promo-card');
        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }, 100);

    const titles = document.querySelectorAll('.section-title');
    titles.forEach((title, index) => {
        title.style.opacity = '0';
        title.style.transform = 'translateX(-50px)';
        title.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        setTimeout(() => {
            title.style.opacity = '1';
            title.style.transform = 'translateX(0)';
        }, index * 200);
    });
}

// ============================================
// SCROLL EFFECTS
// ============================================
function initScrollEffects() {
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        header.style.boxShadow = scrollY > 100 ? '0 4px 12px rgba(0,0,0,0.15)' : '0 2px 8px rgba(0,0,0,0.1)';
    });
}

// ============================================
// HERO SLIDER
// ============================================
function initHeroSlider() {
    const heroSlide = document.querySelector('.hero-slide');
    const backgrounds = [
        'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600',
        'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=1600',
        'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=1600'
    ];
    let currentBg = 0;
    setInterval(() => {
        currentBg = (currentBg + 1) % backgrounds.length;
        heroSlide.style.backgroundImage = `url('${backgrounds[currentBg]}')`;
    }, 5000);
}

// ============================================
// CART BADGE ANIMATION
// ============================================
function initCartBadgeAnimation() {
    const cartBadge = document.getElementById('cartCount');
    setInterval(() => {
        if (cart.length > 0) {
            cartBadge.style.transform = 'scale(1.2)';
            setTimeout(() => { cartBadge.style.transform = 'scale(1)'; }, 200);
        }
    }, 3000);
}

// ============================================
// DISPLAY PRODUCTS
// ============================================
function displayProducts() {
    const container = document.getElementById('productsContainer');
    
    // Clear container before adding new products
    container.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'col-lg-3 col-md-4 col-sm-6 mb-4';
        card.innerHTML = `
            <div class="product-card">
                <!-- Clickable product image -->
                <div class="product-image clickable-image" 
                     style="background-image: url('${product.image}')"
                     onclick="window.location.href='cart.html?id=${product.id}'"
                     title="View ${product.name} in cart">
                </div>
                
                <div class="product-info">
                    <!-- Clickable product title -->
                    <h3 class="product-title clickable-title" 
                        onclick="window.location.href='cart.html?id=${product.id}'"
                        title="View ${product.name} in cart">
                        ${product.name}
                    </h3>
                    
                    <div class="product-price">Price: $${product.price.toFixed(2)}</div>
                    <div class="product-unit">Unit: ${product.unit}</div>
                    
                    <div class="product-actions mt-3">
                        <div class="quantity-selector mb-2">
                            <button class="quantity-btn minus" onclick="decreaseQuantity(${product.id})">-</button>
                            <input type="text" class="quantity-input" id="quantity-${product.id}" value="0" readonly>
                            <button class="quantity-btn plus" onclick="increaseQuantity(${product.id})">+</button>
                        </div>
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus me-1"></i>Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ============================================
// QUANTITY HANDLERS
// ============================================
function increaseQuantity(id) {
    const input = document.getElementById(`quantity-${id}`);
    input.value = parseInt(input.value) + 1;
}

function decreaseQuantity(id) {
    const input = document.getElementById(`quantity-${id}`);
    if (parseInt(input.value) > 1) input.value = parseInt(input.value) - 1;
}

// ============================================
// CART FUNCTIONS
// ============================================
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const qty = parseInt(document.getElementById(`quantity-${id}`).value);

    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += qty;
    else cart.push({ ...product, quantity: qty });

    document.getElementById(`quantity-${id}`).value = 1;
    updateCart();
    updateCartCount();

    // Show toast
    const toast = document.createElement('div');
    toast.className = 'position-fixed bottom-0 end-0 p-3';
    toast.style.zIndex = '11';
    toast.innerHTML = `
        <div class="toast show" role="alert">
            <div class="toast-header">
                <i class="fas fa-check-circle text-success me-2"></i>
                <strong class="me-auto">Added to Cart</strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">${qty} x ${product.name} added to your cart.</div>
        </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    cartItems.innerHTML = '';
    if (cart.length === 0) {
        cartItems.innerHTML = `<div class="text-center p-5">
            <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
            <p class="text-muted">Your cart is empty</p>
        </div>`;
        cartTotal.textContent = 'Price 0.00';
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">Price ${item.price.toFixed(2)}$</div>
                <div class="cart-item-actions">
                    <div class="cart-quantity">
                        <button class="cart-quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <input type="text" class="cart-quantity-input" value="${item.quantity}" readonly>
                        <button class="cart-quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        cartItems.appendChild(div);
    });
    cartTotal.textContent = `Price ${total.toFixed(2)}`;
}

function updateCartQuantity(id, newQty) {
    if (newQty < 1) { removeFromCart(id); return; }
    const item = cart.find(item => item.id === id);
    if (item) { item.quantity = newQty; updateCart(); updateCartCount(); }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    updateCartCount();
}

function updateCartCount() {
    const count = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    count.textContent = totalItems;
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('khmerMarketCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
        updateCartCount();
    }
}

// Save cart to localStorage when page unloads
window.addEventListener('beforeunload', () => {
    localStorage.setItem('khmerMarketCart', JSON.stringify(cart));
});