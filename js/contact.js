// DOM Elements - Same navigation as other pages
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const navLinks = document.getElementById('navLinks');
const menuOverlay = document.getElementById('menuOverlay');
const logo = document.querySelector('.logo');

// Contact Form Elements
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectSelect = document.getElementById('subject');
const productSelection = document.getElementById('productSelection');
const productSelect = document.getElementById('product');
const messageTextarea = document.getElementById('message');
const charCount = document.getElementById('charCount');
const termsCheckbox = document.getElementById('terms');
const submitBtn = document.getElementById('submitBtn');

// Form Error Elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const subjectError = document.getElementById('subjectError');
const messageError = document.getElementById('messageError');
const termsError = document.getElementById('termsError');

// Modal Elements
const successModal = document.getElementById('successModal');
const modalCloseBtn = document.getElementById('modalClose');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalOverlayElement = document.getElementById('modalOverlay');

// FAQ Elements
const faqQuestions = document.querySelectorAll('.faq-question');

// Studio Visit Button
const scheduleVisitBtn = document.getElementById('scheduleVisitBtn');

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

// Form Validation Functions
function validateName() {
    const name = nameInput.value.trim();
    if (!name) {
        showError(nameError, 'Please enter your full name');
        return false;
    }
    if (name.length < 2) {
        showError(nameError, 'Name must be at least 2 characters');
        return false;
    }
    hideError(nameError);
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showError(emailError, 'Please enter your email address');
        return false;
    }
    if (!emailRegex.test(email)) {
        showError(emailError, 'Please enter a valid email address');
        return false;
    }
    hideError(emailError);
    return true;
}

function validateSubject() {
    const subject = subjectSelect.value;
    if (!subject) {
        showError(subjectError, 'Please select an inquiry type');
        return false;
    }
    hideError(subjectError);
    return true;
}

function validateMessage() {
    const message = messageTextarea.value.trim();
    if (!message) {
        showError(messageError, 'Please enter your message');
        return false;
    }
    if (message.length < 10) {
        showError(messageError, 'Message must be at least 10 characters');
        return false;
    }
    hideError(messageError);
    return true;
}

function validateTerms() {
    if (!termsCheckbox.checked) {
        showError(termsError, 'You must agree to the privacy policy');
        return false;
    }
    hideError(termsError);
    return true;
}

function showError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
    errorElement.parentElement.classList.add('error');
}

function hideError(errorElement) {
    errorElement.textContent = '';
    errorElement.classList.remove('show');
    errorElement.parentElement.classList.remove('error');
}

// Character Counter for Message
function updateCharCount() {
    const length = messageTextarea.value.length;
    charCount.textContent = length;
    
    if (length > 1000) {
        charCount.style.color = 'var(--accent-red)';
        messageTextarea.style.borderColor = 'var(--accent-red)';
    } else if (length > 800) {
        charCount.style.color = 'var(--accent-gold)';
        messageTextarea.style.borderColor = 'var(--accent-gold)';
    } else {
        charCount.style.color = 'var(--text-muted)';
        messageTextarea.style.borderColor = '';
    }
}

// Toggle Product Selection based on Subject
function toggleProductSelection() {
    const subject = subjectSelect.value;
    if (subject === 'instrument-inquiry' || subject === 'custom-order') {
        productSelection.style.display = 'block';
        productSelect.required = subject === 'custom-order';
    } else {
        productSelection.style.display = 'none';
        productSelect.required = false;
    }
}

// Handle Form Submission
async function handleSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();
    const isTermsValid = validateTerms();
    
    if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid || !isTermsValid) {
        // Scroll to first error
        const firstError = document.querySelector('.form-error.show');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }
    
    // Disable submit button and show loading state
    submitBtn.disabled = true;
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Sending...</span>';
    
    // Simulate API call (replace with actual API call)
    setTimeout(() => {
        // Show success modal
        successModal.classList.add('active');
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        
        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Reset form
        contactForm.reset();
        updateCharCount();
        
        // Log form data (in production, send to server)
        const formData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            subject: subjectSelect.value,
            product: productSelect.value,
            message: messageTextarea.value.trim(),
            newsletter: document.getElementById('newsletter').checked,
            timestamp: new Date().toISOString()
        };
        
        console.log('Form submitted:', formData);
        
        // In production, you would send this to your server:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(formData)
        // })
        
    }, 1500);
}

// Modal Functions
function openSuccessModal() {
    successModal.classList.add('active');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
    successModal.classList.remove('active');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
}

// FAQ Toggle Function
function toggleFAQ(faqItem) {
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Handle URL Parameters (for product-specific inquiries)
function handleUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const productParam = urlParams.get('product');
    
    if (productParam) {
        // Set the product selection if it exists
        const productOption = productSelect.querySelector(`option[value="${productParam}"]`);
        if (productOption) {
            productSelect.value = productParam;
            subjectSelect.value = 'instrument-inquiry';
            toggleProductSelection();
            
            // Scroll to form
            setTimeout(() => {
                contactForm.scrollIntoView({ behavior: 'smooth' });
            }, 500);
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Initialize navigation
    initNavigation();
    
    // Initialize form
    handleUrlParams();
    updateCharCount();
    toggleProductSelection();
    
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
    
    // Form Event Listeners
    if (contactForm) {
        contactForm.addEventListener('submit', handleSubmit);
    }
    
    if (nameInput) {
        nameInput.addEventListener('blur', validateName);
        nameInput.addEventListener('input', () => hideError(nameError));
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', validateEmail);
        emailInput.addEventListener('input', () => hideError(emailError));
    }
    
    if (subjectSelect) {
        subjectSelect.addEventListener('change', () => {
            validateSubject();
            toggleProductSelection();
        });
    }
    
    if (messageTextarea) {
        messageTextarea.addEventListener('input', updateCharCount);
        messageTextarea.addEventListener('blur', validateMessage);
        messageTextarea.addEventListener('input', () => hideError(messageError));
    }
    
    if (termsCheckbox) {
        termsCheckbox.addEventListener('change', () => hideError(termsError));
    }
    
    // FAQ Event Listeners
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            toggleFAQ(question.parentElement);
        });
    });
    
    // Modal Event Listeners
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeSuccessModal);
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeSuccessModal);
    }
    
    if (modalOverlayElement) {
        modalOverlayElement.addEventListener('click', closeSuccessModal);
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && successModal.classList.contains('active')) {
            closeSuccessModal();
        }
    });
    
    // Studio Visit Button
    if (scheduleVisitBtn) {
        scheduleVisitBtn.addEventListener('click', () => {
            subjectSelect.value = 'studio-visit';
            toggleProductSelection();
            contactForm.scrollIntoView({ behavior: 'smooth' });
            
            // Add visual feedback
            scheduleVisitBtn.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(0.95)' },
                { transform: 'scale(1)' }
            ], {
                duration: 300,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            });
        });
    }
    
    // Directions Link
    const directionsLink = document.getElementById('directionsLink');
    if (directionsLink) {
        directionsLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Kyoto Studio Location:\n\nGion District, Kyoto, Japan\n\n5 minutes from Gion-Shijo Station\n\nOpen by appointment only');
        });
    }
    
    // Initialize with fade-in effect
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
        
        // Add loading state to form buttons (except submit)
        document.querySelectorAll('.btn').forEach(button => {
            if (!button.id.includes('submit') && 
                !button.classList.contains('menu-toggle') &&
                !button.classList.contains('menu-close') &&
                !button.classList.contains('modal-close')) {
                
                button.addEventListener('click', function(e) {
                    if (this.type === 'submit' || this.getAttribute('href') === '#') {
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
            e.target.closest('.nav-links') ||
            e.target.classList.contains('modal-content') ||
            e.target.closest('.modal-content')) {
            return;
        }
    }, { passive: true });
});

// Debug: Log contact form status
console.log('Contact page initialized:', {
    contactFormExists: !!contactForm,
    successModalExists: !!successModal,
    faqQuestionsCount: faqQuestions.length,
    isMobile: isMobile()
});