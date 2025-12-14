// DOM Elements - Same as products page
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const navLinks = document.getElementById('navLinks');
const menuOverlay = document.getElementById('menuOverlay');
const logo = document.querySelector('.logo');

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

// Initialize animations on scroll
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
    
    // Observe philosophy cards
    document.querySelectorAll('.philosophy-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Observe image cards
    document.querySelectorAll('.image-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Initialize navigation
    initNavigation();
    initScrollAnimations();
    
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
    
    // Initialize with fade-in effect
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Add loading state to buttons
    document.querySelectorAll('.btn').forEach(button => {
        if (!button.classList.contains('menu-toggle') &&
            !button.classList.contains('menu-close')) {
            
            button.addEventListener('click', function(e) {
                // Only for buttons that don't have special handlers
                if (this.getAttribute('href') && !this.getAttribute('href').startsWith('#')) {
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
    
    // Prevent unwanted behaviors on mobile
    document.addEventListener('touchmove', function(e) {
        // Allow touch scrolling only on scrollable elements
        if (e.target.classList.contains('nav-links') ||
            e.target.closest('.nav-links')) {
            return;
        }
    }, { passive: true });
});

// Debug: Log hamburger menu status
console.log('About page hamburger menu initialized:', {
    menuToggleExists: !!menuToggle,
    navLinksExists: !!navLinks,
    menuOverlayExists: !!menuOverlay,
    isMobile: isMobile()
});