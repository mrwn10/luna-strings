// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const navLinks = document.getElementById('navLinks');
const menuOverlay = document.getElementById('menuOverlay');
const wishlistButtons = document.querySelectorAll('.wishlist-btn');
const wishlistNotification = document.getElementById('wishlistNotification');
const logo = document.querySelector('.logo'); // Get the main navbar logo

// Wishlist State
let wishlist = JSON.parse(localStorage.getItem('lunaWishlist')) || [];

// Show notification
function showNotification(message, type = 'success') {
    if (wishlistNotification) {
        const icon = wishlistNotification.querySelector('i');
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
        // Show logo
        logo.style.opacity = '1';
        logo.style.visibility = 'visible';
        logo.style.pointerEvents = 'auto';
        logo.style.transition = 'opacity 0.3s ease 0.2s, visibility 0.3s ease 0.2s';
    } else {
        // Hide logo
        logo.style.opacity = '0';
        logo.style.visibility = 'hidden';
        logo.style.pointerEvents = 'none';
        logo.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';
    }
}

// Smooth animation functions
function openMobileMenu() {
    navLinks.classList.add('active');
    menuOverlay.classList.add('active');
    menuToggle.classList.add('active');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    
    // Hide main navbar logo when menu opens
    toggleLogoVisibility(false);
    
    // Animate menu items with right-side animation
    const navItems = navLinks.querySelectorAll('.nav-link');
    navItems.forEach((item, index) => {
        item.style.animationDelay = `${0.1 + (index * 0.1)}s`;
    });
}

function closeMobileMenu() {
    navLinks.classList.remove('active');
    menuOverlay.classList.remove('active');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    
    // Show main navbar logo when menu closes
    toggleLogoVisibility(true);
}

// Initialize navigation based on screen size
function initNavigation() {
    if (isMobile()) {
        // Hide nav links initially on mobile
        navLinks.style.display = 'none';
        // Show hamburger menu
        menuToggle.style.display = 'flex';
        // Make sure logo is visible initially
        toggleLogoVisibility(true);
    } else {
        // Show nav links on desktop
        navLinks.style.display = 'flex';
        // Hide hamburger menu
        menuToggle.style.display = 'none';
        // Make sure logo is visible on desktop
        if (logo) {
            logo.style.opacity = '1';
            logo.style.visibility = 'visible';
            logo.style.pointerEvents = 'auto';
        }
        // Ensure mobile menu is closed
        closeMobileMenu();
    }
}

// Mobile Menu Toggle
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        
        if (isMobile()) {
            if (navLinks.classList.contains('active')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        }
    });
}

// Mobile Menu Close Button
if (menuClose) {
    menuClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMobileMenu();
    });
}

// Close mobile menu when clicking overlay
if (menuOverlay) {
    menuOverlay.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMobileMenu();
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (isMobile() && navLinks && navLinks.classList.contains('active') && 
        !navLinks.contains(e.target) && 
        !menuToggle.contains(e.target) &&
        !menuOverlay.contains(e.target)) {
        closeMobileMenu();
    }
});

// Close mobile menu when pressing Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMobile() && navLinks && navLinks.classList.contains('active')) {
        closeMobileMenu();
    }
});

// Close menu when clicking on a link (on mobile)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (isMobile()) {
            closeMobileMenu();
        }
    });
});

// Wishlist Functionality
wishlistButtons.forEach((button, index) => {
    const productCard = button.closest('.product-card');
    const productName = productCard.querySelector('.product-title').textContent;
    
    // Check if item is in wishlist
    if (wishlist.includes(productName)) {
        button.classList.add('active');
        button.innerHTML = '<i class="fas fa-heart"></i>';
    }
    
    button.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (wishlist.includes(productName)) {
            // Remove from wishlist
            wishlist = wishlist.filter(item => item !== productName);
            button.classList.remove('active');
            button.innerHTML = '<i class="far fa-heart"></i>';
            showNotification(`Removed from cherished list`);
            
            // Smooth animation
            button.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(0.8)' },
                { transform: 'scale(1)' }
            ], {
                duration: 300,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            });
        } else {
            // Add to wishlist
            wishlist.push(productName);
            button.classList.add('active');
            button.innerHTML = '<i class="fas fa-heart"></i>';
            showNotification(`Added to cherished list`);
            
            // Smooth animation
            button.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(1.2)' },
                { transform: 'scale(1)' }
            ], {
                duration: 300,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            });
            
            // Create floating heart effect
            createHeartAnimation(button);
        }
        
        localStorage.setItem('lunaWishlist', JSON.stringify(wishlist));
    });
});

// Create floating heart animation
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
    
    // Animate heart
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
    
    // Close mobile menu when switching to desktop
    if (!isMobile() && navLinks.classList.contains('active')) {
        closeMobileMenu();
    }
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    
    // Lazy loading images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src') || img.src;
                    
                    // Only update if different
                    if (img.src !== src) {
                        img.src = src;
                    }
                    
                    img.classList.remove('loading');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '100px 0px',
            threshold: 0.1
        });
        
        lazyImages.forEach(img => {
            // Store original src in data-src if not already
            if (!img.hasAttribute('data-src')) {
                img.setAttribute('data-src', img.src);
            }
            
            img.classList.add('loading');
            imageObserver.observe(img);
        });
    }
    
    // Product card hover effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const image = card.querySelector('img');
        
        card.addEventListener('mouseenter', () => {
            if (!isMobile()) {
                card.style.transform = 'translateY(-10px)';
                if (image) {
                    image.style.transform = 'scale(1.08)';
                }
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (!isMobile()) {
                card.style.transform = 'translateY(0)';
                if (image) {
                    image.style.transform = 'scale(1)';
                }
            }
        });
    });
    
    // Smooth scrolling for anchor links with allowance for fixed navbar
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href !== '') {
                e.preventDefault();
                
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    const headerHeight = document.querySelector('.navbar').offsetHeight;
                    const extraSpacing = 30; // Extra spacing for mobile allowance
                    const targetPosition = targetElement.offsetTop - headerHeight - extraSpacing;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    if (isMobile()) {
                        closeMobileMenu();
                    }
                }
            }
        });
    });
    
    // Add loaded class for transitions
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Add loading state to buttons
    document.querySelectorAll('.btn').forEach(button => {
        if (!button.classList.contains('wishlist-btn')) {
            button.addEventListener('click', function(e) {
                const originalContent = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                this.style.width = this.offsetWidth + 'px';
                this.disabled = true;
                
                setTimeout(() => {
                    this.innerHTML = originalContent;
                    this.style.width = '';
                    this.disabled = false;
                }, 1500);
            });
        }
    });
    
    // Initialize scroll-based animations
    function checkScroll() {
        const elements = document.querySelectorAll('.feature-item, .product-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize scroll animations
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
    
    // Fix for mobile spacing issue - add scroll allowance for all sections
    function adjustMobileSpacing() {
        if (isMobile()) {
            const featuredSection = document.querySelector('.featured-section');
            if (featuredSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                featuredSection.style.paddingTop = `${navbarHeight + 40}px`;
            }
            
            // Add data attributes to all sections for scroll allowance
            const sections = document.querySelectorAll('section[id], header[id], div[id]');
            sections.forEach(section => {
                if (section.id) {
                    section.style.scrollMarginTop = '90px';
                }
            });
        }
    }
    
    // Run on load and resize
    adjustMobileSpacing();
    window.addEventListener('resize', adjustMobileSpacing);
    
    // Smooth page transitions
    const fadeElements = document.querySelectorAll('.hero-content, .hero-image, .section-header, .product-card, .feature-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
});

// Add touch improvements for mobile
document.addEventListener('touchstart', () => {}, {passive: true});

// Prevent body scroll when menu is open
const preventScroll = (e) => {
    if (isMobile() && navLinks.classList.contains('active')) {
        e.preventDefault();
    }
};

document.addEventListener('touchmove', preventScroll, { passive: false });
document.addEventListener('wheel', preventScroll, { passive: false });