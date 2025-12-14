// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const navLinks = document.getElementById('navLinks');
const menuOverlay = document.getElementById('menuOverlay');
const filterTabs = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');
const productsContainer = document.getElementById('productsContainer');
const visibleCount = document.getElementById('visibleCount');
const noResults = document.getElementById('noResults');
const resetFiltersBtn = document.getElementById('resetFilters');
const sortSelect = document.getElementById('sortSelect');
const quickViewBtns = document.querySelectorAll('.quick-view-btn');
const viewDetailsBtns = document.querySelectorAll('.view-details-btn');
const inquireBtns = document.querySelectorAll('.inquire-btn');
const quickViewModal = document.getElementById('quickViewModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');
const wishlistBtns = document.querySelectorAll('.wishlist-btn');
const wishlistNotification = document.getElementById('wishlistNotification');
const logo = document.querySelector('.logo');

// Product Data
const products = {
    'sakura-soprano': {
        id: 'sakura-soprano',
        name: 'Sakura Soprano',
        series: 'Sakura',
        size: 'Soprano',
        price: 4499,
        rating: 4.5,
        reviewCount: 48,
        imagePath: '../img/product2.jpg',
        badge: 'Most Popular',
        badgeColor: 'badge-popular',
        description: 'Delicate cherry blossom inlay with bright, cheerful tone. Perfect for traditional melodies and beginners.',
        features: [
            'Traditional Japanese cherry blossom design',
            'Bright, cheerful tone perfect for beginners',
            'Hand-carved fretboard with mother of pearl markers',
            'Lightweight mahogany construction',
            'Includes premium padded case'
        ],
        specs: {
            length: '21"',
            wood: 'Mahogany',
            finish: 'Satin',
            strings: 'Aquila Nylgut',
            weight: '0.8 kg'
        },
        craftingTime: '4-6 weeks',
        shipping: 'Free within Japan'
    },
    'bamboo-concert': {
        id: 'bamboo-concert',
        name: 'Bamboo Concert',
        series: 'Bamboo',
        size: 'Concert',
        price: 5399,
        rating: 5,
        reviewCount: 32,
        imagePath: '../img/product3.jpg',
        badge: 'Eco-Friendly',
        badgeColor: 'badge-sustainable',
        description: 'Sustainable bamboo construction with warm, resonant tone. Excellent projection and sustain.',
        features: [
            'Sustainable bamboo construction',
            'Warm, resonant tone with excellent sustain',
            'Reinforced neck for stability',
            'Satin finish for smooth playability',
            'Professional setup included'
        ],
        specs: {
            length: '23"',
            wood: 'Bamboo',
            finish: 'Natural',
            strings: 'Worth Brown',
            weight: '1.1 kg'
        },
        craftingTime: '4-6 weeks',
        shipping: 'Free within Japan'
    },
    'moonlight-tenor': {
        id: 'moonlight-tenor',
        name: 'Moonlight Tenor',
        series: 'Moonlight',
        size: 'Tenor',
        price: 7999,
        rating: 4,
        reviewCount: 19,
        imagePath: '../img/product4.jpg',
        badge: 'Premium',
        badgeColor: 'badge-premium',
        description: 'Professional-grade tenor with mother of pearl moon phases. Deep resonance and complex tones.',
        features: [
            'Premium Hawaiian koa wood',
            'Mother of pearl moon phase inlays',
            'Professional-grade tuning machines',
            'Rich, complex tone with excellent projection',
            'Includes hard-shell case'
        ],
        specs: {
            length: '26"',
            wood: 'Koa',
            finish: 'Gloss',
            strings: 'Living Water',
            weight: '1.3 kg'
        },
        craftingTime: '4-6 weeks',
        shipping: 'Free within Japan'
    },
    'sakura-concert': {
        id: 'sakura-concert',
        name: 'Sakura Concert',
        series: 'Sakura',
        size: 'Concert',
        price: 5899,
        rating: 5,
        reviewCount: 41,
        imagePath: '../img/product5.jpg',
        badge: 'Limited Edition',
        badgeColor: 'badge-limited',
        description: 'Hand-painted cherry blossom details on solid spruce top. Balanced tone perfect for vocal accompaniment.',
        features: [
            'Hand-painted cherry blossom details',
            'Solid spruce top for enhanced resonance',
            'Rosewood fretboard and bridge',
            'Balanced tone for vocal accompaniment',
            'Limited edition - only 50 pieces'
        ],
        specs: {
            length: '23"',
            wood: 'Spruce/Rosewood',
            finish: 'Gloss',
            strings: 'Fremont Blackline',
            weight: '1.0 kg'
        },
        craftingTime: '4-6 weeks',
        shipping: 'Free within Japan'
    },
    'bamboo-tenor': {
        id: 'bamboo-tenor',
        name: 'Bamboo Tenor',
        series: 'Bamboo',
        size: 'Tenor',
        price: 7299,
        rating: 5,
        reviewCount: 52,
        imagePath: '../img/product6.jpg',
        badge: 'Best Seller',
        badgeColor: 'badge-bestseller',
        description: 'Carbon-reinforced bamboo construction. Powerful projection with climate-resistant stability.',
        features: [
            'Carbon fiber reinforced bamboo',
            'Climate-resistant construction',
            'Deep, guitar-like resonance',
            'Modern minimalist design',
            'Includes humidity monitor'
        ],
        specs: {
            length: '26"',
            wood: 'Carbon Bamboo',
            finish: 'Matte',
            strings: 'Martin M600',
            weight: '1.2 kg'
        },
        craftingTime: '4-6 weeks',
        shipping: 'Free within Japan'
    }
};

// Current State
let currentFilter = 'all';
let currentSort = 'featured';

// Wishlist State
let wishlist = JSON.parse(localStorage.getItem('lunaWishlist')) || [];

// Show notification
function showNotification(message, type = 'success') {
    if (wishlistNotification) {
        const text = wishlistNotification.querySelector('span');
        
        text.textContent = message;
        wishlistNotification.classList.add('show');
        
        setTimeout(() => {
            wishlistNotification.classList.remove('show');
        }, 3000);
    }
}

// Check if device is mobile
function isMobile() {
    return window.innerWidth <= 768;
}

// Toggle main navbar logo visibility
function toggleLogoVisibility(show) {
    if (!logo || !isMobile()) return;
    
    if (show) {
        logo.style.opacity = '1';
        logo.style.visibility = 'visible';
        logo.style.pointerEvents = 'auto';
        logo.style.transition = 'opacity 0.3s ease 0.2s, visibility 0.3s ease 0.2s';
    } else {
        logo.style.opacity = '0';
        logo.style.visibility = 'hidden';
        logo.style.pointerEvents = 'none';
        logo.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';
    }
}

// Smooth animation functions
function openMobileMenu() {
    if (!navLinks || !menuOverlay || !menuToggle) return;
    
    navLinks.classList.add('active');
    menuOverlay.classList.add('active');
    menuToggle.classList.add('active');
    menuToggle.setAttribute('aria-expanded', 'true');
    
    // Use a more reliable method for disabling body scroll
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    document.body.style.height = '100%';
    
    toggleLogoVisibility(false);
    
    const navItems = navLinks.querySelectorAll('.nav-link');
    navItems.forEach((item, index) => {
        item.style.animationDelay = `${0.1 + (index * 0.1)}s`;
    });
}

function closeMobileMenu() {
    if (!navLinks || !menuOverlay || !menuToggle) return;
    
    navLinks.classList.remove('active');
    menuOverlay.classList.remove('active');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    
    // Re-enable body scroll
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
    document.body.style.height = '';
    
    toggleLogoVisibility(true);
}

// Initialize navigation based on screen size
function initNavigation() {
    if (!navLinks || !menuToggle || !logo) return;
    
    if (isMobile()) {
        navLinks.style.display = 'none';
        menuToggle.style.display = 'flex';
        toggleLogoVisibility(true);
    } else {
        navLinks.style.display = 'flex';
        menuToggle.style.display = 'none';
        if (logo) {
            logo.style.opacity = '1';
            logo.style.visibility = 'visible';
            logo.style.pointerEvents = 'auto';
        }
        // Make sure mobile menu is closed on desktop
        closeMobileMenu();
    }
}

// Check URL parameters
function checkUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const filter = params.get('filter');
    const product = params.get('product');
    
    if (filter) {
        const filterTab = document.querySelector(`.filter-tab[data-filter="${filter}"]`);
        if (filterTab) {
            filterTab.click();
        }
    }
    
    if (product && products[product]) {
        setTimeout(() => {
            showQuickView(product);
        }, 500);
    }
}

// Initialize filters
function initFilters() {
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            currentFilter = tab.dataset.filter;
            filterProducts();
            updateUrl();
        });
    });
    
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            const allTab = document.querySelector('.filter-tab[data-filter="all"]');
            if (allTab) {
                allTab.click();
            }
        });
    }
}

// Initialize sorting
function initSorting() {
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            sortProducts();
            updateProductCount();
        });
    }
}

// Filter products
function filterProducts() {
    let visibleProducts = [];
    
    productCards.forEach(card => {
        const category = card.dataset.category;
        const shouldShow = currentFilter === 'all' || category === currentFilter;
        
        if (shouldShow) {
            card.style.display = 'flex';
            visibleProducts.push(card);
            card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
    
    updateProductCount();
    
    if (noResults) {
        if (visibleProducts.length === 0) {
            noResults.style.display = 'block';
            noResults.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
            noResults.style.display = 'none';
        }
    }
    
    sortProducts();
}

// Sort products
function sortProducts() {
    const visibleCards = Array.from(productCards).filter(card => 
        card.style.display !== 'none'
    );
    
    visibleCards.sort((a, b) => {
        const aPrice = parseInt(a.dataset.price);
        const bPrice = parseInt(b.dataset.price);
        const aRating = parseFloat(a.dataset.rating);
        const bRating = parseFloat(b.dataset.rating);
        const aName = a.querySelector('.product-title').textContent;
        const bName = b.querySelector('.product-title').textContent;
        const aFeatured = a.dataset.featured === 'true';
        const bFeatured = b.dataset.featured === 'true';
        
        switch (currentSort) {
            case 'price-low':
                return aPrice - bPrice;
            case 'price-high':
                return bPrice - aPrice;
            case 'name':
                return aName.localeCompare(bName);
            case 'featured':
            default:
                if (aFeatured && !bFeatured) return -1;
                if (!aFeatured && bFeatured) return 1;
                return bRating - aRating;
        }
    });
    
    visibleCards.forEach((card, index) => {
        productsContainer.appendChild(card);
        card.style.animationDelay = `${0.1 * index}s`;
        card.style.animation = 'fadeInUp 0.4s ease forwards';
    });
}

// Update product count
function updateProductCount() {
    const visibleCards = Array.from(productCards).filter(card => 
        card.style.display !== 'none'
    );
    
    if (visibleCount) {
        visibleCount.textContent = visibleCards.length;
    }
}

// Update URL
function updateUrl() {
    const url = new URL(window.location);
    
    if (currentFilter === 'all') {
        url.searchParams.delete('filter');
    } else {
        url.searchParams.set('filter', currentFilter);
    }
    
    window.history.replaceState({}, '', url);
}

// Initialize modal
function initModal() {
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.dataset.product;
            showQuickView(productId);
        });
    });
    
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.dataset.product;
            showQuickView(productId);
        });
    });
    
    inquireBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.dataset.product;
            window.location.href = `contact.html?product=${productId}`;
        });
    });
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && quickViewModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Show quick view modal
function showQuickView(productId) {
    const product = products[productId];
    if (!product) return;
    
    const modalHTML = `
        <div class="modal-product">
            <div class="modal-top-section">
                <div class="modal-images">
                    ${product.badge ? `<div class="modal-badge ${product.badgeColor}">${product.badge}</div>` : ''}
                    <img src="${product.imagePath}" alt="${product.name}" class="modal-main-image">
                </div>
                
                <div class="modal-info">
                    <div class="modal-header">
                        <span class="modal-series">${product.series} Series • ${product.size}</span>
                        <h2 class="modal-title">${product.name}</h2>
                        <div class="modal-rating">
                            <div class="stars">
                                ${generateStars(product.rating)}
                            </div>
                            <span class="rating-text">${product.rating} • ${product.reviewCount} reviews</span>
                        </div>
                    </div>
                    
                    <p class="modal-description">${product.description}</p>
                    
                    <div class="modal-features-specs">
                        <div class="modal-features">
                            <h3>Key Features</h3>
                            <ul>
                                ${product.features.map(feature => `
                                    <li>
                                        <i class="fas fa-check"></i>
                                        <span>${feature}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                        
                        <div class="modal-specs">
                            <h3>Specifications</h3>
                            <div class="specs-grid">
                                <div class="spec-item">
                                    <i class="fas fa-ruler-vertical"></i>
                                    <div>
                                        <span class="spec-label">Length</span>
                                        <span class="spec-value">${product.specs.length}</span>
                                    </div>
                                </div>
                                <div class="spec-item">
                                    <i class="fas fa-tree"></i>
                                    <div>
                                        <span class="spec-label">Wood</span>
                                        <span class="spec-value">${product.specs.wood}</span>
                                    </div>
                                </div>
                                <div class="spec-item">
                                    <i class="fas fa-paint-brush"></i>
                                    <div>
                                        <span class="spec-label">Finish</span>
                                        <span class="spec-value">${product.specs.finish}</span>
                                    </div>
                                </div>
                                <div class="spec-item">
                                    <i class="fas fa-music"></i>
                                    <div>
                                        <span class="spec-label">Strings</span>
                                        <span class="spec-value">${product.specs.strings}</span>
                                    </div>
                                </div>
                                <div class="spec-item">
                                    <i class="fas fa-weight-hanging"></i>
                                    <div>
                                        <span class="spec-label">Weight</span>
                                        <span class="spec-value">${product.specs.weight}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="modal-footer">
                <div class="modal-pricing-actions">
                    <div class="modal-pricing">
                        <div class="price-amount">₱${product.price.toLocaleString()}</div>
                        <div class="price-details">
                            <span class="price-info">+ ${product.shipping}</span>
                            <div class="crafting-time">
                                <i class="fas fa-clock"></i>
                                <span>Crafting time: ${product.craftingTime}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="modal-actions">
                        <button class="btn btn-outline modal-wishlist" data-product="${productId}">
                            <i class="far fa-heart"></i>
                            <span>Add to Cherished List</span>
                        </button>
                        <a href="contact.html?product=${productId}" class="btn btn-primary">
                            <i class="fas fa-envelope"></i>
                            <span>Inquire Now</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modalContent.innerHTML = modalHTML;
    quickViewModal.classList.add('active');
    
    // Use a more reliable method for disabling body scroll
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    document.body.style.height = '100%';
    
    const modalWishlistBtn = modalContent.querySelector('.modal-wishlist');
    if (modalWishlistBtn) {
        modalWishlistBtn.addEventListener('click', () => {
            toggleWishlist(productId, product.name, modalWishlistBtn);
        });
        
        if (wishlist.includes(product.name)) {
            modalWishlistBtn.innerHTML = '<i class="fas fa-heart"></i><span>Remove from Cherished List</span>';
            modalWishlistBtn.classList.add('active');
        }
    }
}

// Close modal
function closeModal() {
    if (!quickViewModal) return;
    
    quickViewModal.classList.remove('active');
    
    // Re-enable body scroll
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
    document.body.style.height = '';
}

// Generate star rating HTML
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Initialize wishlist
function initWishlist() {
    wishlistBtns.forEach(btn => {
        const card = btn.closest('.product-card');
        const productName = card.querySelector('.product-title').textContent;
        const productId = btn.closest('.product-card').querySelector('.quick-view-btn')?.dataset.product;
        
        if (wishlist.includes(productName)) {
            btn.innerHTML = '<i class="fas fa-heart"></i>';
            btn.classList.add('active');
        }
        
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(productId, productName, btn);
        });
    });
}

// Get wishlist from localStorage
function getWishlist() {
    return JSON.parse(localStorage.getItem('lunaWishlist')) || [];
}

// Toggle wishlist item
function toggleWishlist(productId, productName, button) {
    let wishlist = getWishlist();
    
    if (wishlist.includes(productName)) {
        wishlist = wishlist.filter(item => item !== productName);
        button.innerHTML = '<i class="far fa-heart"></i>';
        if (button.querySelector('span')) {
            button.querySelector('span').textContent = 'Add to Cherished List';
        }
        button.classList.remove('active');
        showNotification(`Removed "${productName}" from cherished list`);
        
        button.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(0.8)' },
            { transform: 'scale(1)' }
        ], {
            duration: 300,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        });
    } else {
        wishlist.push(productName);
        button.innerHTML = '<i class="fas fa-heart"></i>';
        if (button.querySelector('span')) {
            button.querySelector('span').textContent = 'Remove from Cherished List';
        }
        button.classList.add('active');
        showNotification(`Added "${productName}" to cherished list`);
        
        button.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(1.2)' },
            { transform: 'scale(1)' }
        ], {
            duration: 300,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        });
        
        createHeartAnimation(button);
    }
    
    localStorage.setItem('lunaWishlist', JSON.stringify(wishlist));
}

// Create heart animation
function createHeartAnimation(button) {
    const heart = document.createElement('i');
    heart.className = 'fas fa-heart';
    heart.style.position = 'fixed';
    heart.style.color = '#c53030';
    heart.style.fontSize = '24px';
    heart.style.opacity = '0';
    heart.style.zIndex = '10000';
    heart.style.pointerEvents = 'none';
    heart.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    
    const rect = button.getBoundingClientRect();
    heart.style.left = rect.left + rect.width/2 + 'px';
    heart.style.top = rect.top + 'px';
    
    document.body.appendChild(heart);
    
    requestAnimationFrame(() => {
        heart.style.opacity = '1';
        heart.style.transform = 'translateY(-40px) scale(1.5)';
    });
    
    setTimeout(() => {
        heart.style.opacity = '0';
        heart.style.transform = 'translateY(-80px) scale(0.5)';
        setTimeout(() => {
            if (heart.parentNode) {
                document.body.removeChild(heart);
            }
        }, 800);
    }, 800);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavigation();
    initFilters();
    initSorting();
    initModal();
    initWishlist();
    checkUrlParams();
    updateProductCount();
    
    // CRITICAL FIX: Mobile Menu Event Listeners - SIMPLIFIED
    if (menuToggle) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Always check if mobile
            if (window.innerWidth <= 768) {
                if (navLinks.classList.contains('active')) {
                    closeMobileMenu();
                } else {
                    openMobileMenu();
                }
            }
        });
    }
    
    if (menuClose) {
        menuClose.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMobileMenu();
        });
    }
    
    if (menuOverlay) {
        menuOverlay.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMobileMenu();
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                closeMobileMenu();
            }
        });
    });
    
    // Close mobile menu with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && window.innerWidth <= 768 && navLinks && navLinks.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        initNavigation();
        
        // Close mobile menu if resizing to desktop
        if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Product card hover effects (desktop only)
    productCards.forEach(card => {
        const image = card.querySelector('img');
        
        card.addEventListener('mouseenter', () => {
            if (window.innerWidth > 768) {
                card.style.transform = 'translateY(-10px)';
                if (image) {
                    image.style.transform = 'scale(1.08)';
                }
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (window.innerWidth > 768) {
                card.style.transform = 'translateY(0)';
                if (image) {
                    image.style.transform = 'scale(1)';
                }
            }
        });
    });
    
    // Initialize scroll-based animations
    function checkScroll() {
        const elements = document.querySelectorAll('.product-card, .info-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    window.addEventListener('scroll', checkScroll);
    checkScroll();
    
    // Initialize with fade-in effect
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Add loading state to buttons (excluding wishlist buttons)
    document.querySelectorAll('.btn').forEach(button => {
        if (!button.classList.contains('wishlist-btn') && 
            !button.classList.contains('menu-toggle') &&
            !button.classList.contains('menu-close') &&
            !button.classList.contains('modal-close')) {
            
            button.addEventListener('click', function(e) {
                // Only for buttons that don't have special handlers
                if (!this.closest('.product-actions') && 
                    !this.classList.contains('filter-tab') &&
                    !this.classList.contains('quick-view-btn') &&
                    !this.classList.contains('view-details-btn') &&
                    !this.classList.contains('inquire-btn')) {
                    
                    const originalContent = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                    this.style.width = this.offsetWidth + 'px';
                    this.disabled = true;
                    
                    setTimeout(() => {
                        this.innerHTML = originalContent;
                        this.style.width = '';
                        this.disabled = false;
                    }, 1500);
                }
            });
        }
    });
    
    // Fix for iOS Safari 100vh issue
    function fixVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    window.addEventListener('resize', fixVH);
    window.addEventListener('orientationchange', fixVH);
    fixVH();
});

// Prevent unwanted behaviors on mobile
document.addEventListener('touchmove', function(e) {
    // Allow touch scrolling only on scrollable elements
    if (e.target.classList.contains('modal-content') || 
        e.target.closest('.modal-content') ||
        e.target.classList.contains('nav-links') ||
        e.target.closest('.nav-links')) {
        return;
    }
}, { passive: true });

// Debug: Log hamburger menu status
console.log('Hamburger menu initialized:', {
    menuToggleExists: !!menuToggle,
    navLinksExists: !!navLinks,
    menuOverlayExists: !!menuOverlay,
    isMobile: isMobile()
});