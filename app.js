// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const pricingToggle = document.getElementById('pricingToggle');
const testimonialTrack = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carouselDots = document.getElementById('carouselDots');
const newsletterForm = document.getElementById('newsletterForm');

// State variables
let currentTestimonial = 0;
let testimonialInterval;
let isYearly = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing ADmyBRAND AI Suite...');
    initDarkModeSupport();
    initNavbar();
    initPricingToggle();
    initTestimonialCarousel();
    initFAQ();
    initNewsletterForm();
    initScrollAnimations();
    initSmoothScrolling();
    initCTAButtons();
});

// Dark mode support initialization
function initDarkModeSupport() {
    console.log('Initializing dark mode support...');
    
    // Detect system dark mode preference
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Apply initial theme based on system preference
    if (prefersDarkMode.matches) {
        document.documentElement.setAttribute('data-color-scheme', 'dark');
        console.log('System prefers dark mode - applied dark theme');
    } else {
        document.documentElement.setAttribute('data-color-scheme', 'light');
        console.log('System prefers light mode - applied light theme');
    }
    
    // Listen for changes in system theme
    prefersDarkMode.addEventListener('change', function(e) {
        const newTheme = e.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-color-scheme', newTheme);
        console.log('System theme changed to:', newTheme);
        updateThemeColors();
    });
    
    // Initial theme setup
    updateThemeColors();
}

function updateThemeColors() {
    // This function ensures proper theme transition
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    
    // Force a repaint to ensure smooth transition
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

// Enhanced navbar functionality
function initNavbar() {
    console.log('Initializing navbar...');
    
    // Navbar scroll effect with dark mode support
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    handleScroll();

    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            const isActive = navMenu.classList.contains('active');
            
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
            
            // Update ARIA attributes
            this.setAttribute('aria-expanded', (!isActive).toString());
            
            console.log('Mobile menu toggled:', !isActive);
        });
    }

    // Close mobile menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

// Fixed pricing toggle functionality
function initPricingToggle() {
    console.log('Initializing pricing toggle...');
    
    if (pricingToggle) {
        // Add click event listener with proper event handling
        pricingToggle.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Pricing toggle clicked - current state:', isYearly);
            
            isYearly = !isYearly;
            this.classList.toggle('active', isYearly);
            
            console.log('Pricing toggle new state:', isYearly);
            updatePricing();
        });
        
        // Initialize pricing display
        updatePricing();
    } else {
        console.warn('Pricing toggle element not found');
    }
}

function updatePricing() {
    console.log('Updating pricing, isYearly:', isYearly);
    
    const priceElements = document.querySelectorAll('.price-amount');
    console.log('Found price elements:', priceElements.length);
    
    priceElements.forEach((element, index) => {
        const monthlyPrice = element.getAttribute('data-monthly');
        const yearlyPrice = element.getAttribute('data-yearly');
        
        console.log(`Price element ${index}: monthly=${monthlyPrice}, yearly=${yearlyPrice}`);
        
        if (monthlyPrice && yearlyPrice) {
            const newPrice = isYearly ? yearlyPrice : monthlyPrice;
            element.textContent = newPrice;
            console.log(`Updated price ${index} to: ${newPrice}`);
        }
    });
    
    // Update period text
    const periodElements = document.querySelectorAll('.price-period');
    periodElements.forEach((element, index) => {
        const newPeriod = isYearly ? '/month' : '/month';
        element.textContent = newPeriod;
        console.log(`Updated period ${index} to: ${newPeriod}`);
    });
    
    // Update toggle labels visual state
    const toggleLabels = document.querySelectorAll('.toggle-label');
    toggleLabels.forEach((label, index) => {
        if (index === 0) { // Monthly
            label.style.opacity = isYearly ? '0.6' : '1';
            label.style.fontWeight = isYearly ? 'normal' : 'bold';
        } else if (index === 1) { // Yearly
            label.style.opacity = isYearly ? '1' : '0.6';
            label.style.fontWeight = isYearly ? 'bold' : 'normal';
        }
    });
}

// Enhanced testimonial carousel functionality
function initTestimonialCarousel() {
    console.log('Initializing testimonial carousel...');
    
    const testimonials = document.querySelectorAll('.testimonial-card');
    const totalTestimonials = testimonials.length;
    
    console.log('Found testimonials:', totalTestimonials);

    if (totalTestimonials === 0) return;

    // Create carousel dots
    createCarouselDots(totalTestimonials);

    // Auto-play functionality
    startAutoPlay();

    // Navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Previous button clicked');
            stopAutoPlay();
            goToPreviousTestimonial();
            startAutoPlay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Next button clicked');
            stopAutoPlay();
            goToNextTestimonial();
            startAutoPlay();
        });
    }

    // Pause on hover
    const carousel = document.querySelector('.testimonials-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
    }
}

function createCarouselDots(count) {
    if (!carouselDots) return;
    
    carouselDots.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const dot = document.createElement('button');
        dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        dot.addEventListener('click', function(e) {
            e.preventDefault();
            console.log(`Dot ${i} clicked`);
            stopAutoPlay();
            goToTestimonial(i);
            startAutoPlay();
        });
        carouselDots.appendChild(dot);
    }
}

function goToTestimonial(index) {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const totalTestimonials = testimonials.length;
    
    if (index < 0) {
        currentTestimonial = totalTestimonials - 1;
    } else if (index >= totalTestimonials) {
        currentTestimonial = 0;
    } else {
        currentTestimonial = index;
    }
    
    updateCarousel();
}

function goToNextTestimonial() {
    goToTestimonial(currentTestimonial + 1);
}

function goToPreviousTestimonial() {
    goToTestimonial(currentTestimonial - 1);
}

function updateCarousel() {
    if (!testimonialTrack) return;
    
    const translateX = -currentTestimonial * 100;
    testimonialTrack.style.transform = `translateX(${translateX}%)`;
    
    // Update dots
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
    
    console.log(`Carousel updated to testimonial ${currentTestimonial}`);
}

function startAutoPlay() {
    testimonialInterval = setInterval(goToNextTestimonial, 5000);
}

function stopAutoPlay() {
    if (testimonialInterval) {
        clearInterval(testimonialInterval);
    }
}

// Fixed FAQ accordion functionality
function initFAQ() {
    console.log('Initializing FAQ...');
    
    const faqItems = document.querySelectorAll('.faq-item');
    console.log('Found FAQ items:', faqItems.length);
    
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            console.log(`Setting up FAQ item ${index}`);
            
            question.addEventListener('click', function(e) {
                e.preventDefault();
                console.log(`FAQ item ${index} clicked`);
                
                const wasActive = item.classList.contains('active');
                console.log(`FAQ item ${index} was active:`, wasActive);
                
                // Close all FAQ items first
                faqItems.forEach(faqItem => {
                    faqItem.classList.remove('active');
                    const faqQuestion = faqItem.querySelector('.faq-question');
                    if (faqQuestion) {
                        faqQuestion.setAttribute('aria-expanded', 'false');
                    }
                });
                
                // Open clicked item if it wasn't active
                if (!wasActive) {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                    console.log(`FAQ item ${index} opened`);
                } else {
                    console.log(`FAQ item ${index} closed`);
                }
            });
            
            // Initialize ARIA attributes
            question.setAttribute('aria-expanded', 'false');
            question.setAttribute('role', 'button');
            question.setAttribute('tabindex', '0');
            
            // Add keyboard support
            question.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        }
    });
}

// Enhanced newsletter form functionality
function initNewsletterForm() {
    console.log('Initializing newsletter form...');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Newsletter form submitted');
            
            const emailInput = this.querySelector('input[type="email"]');
            const submitBtn = this.querySelector('button[type="submit"]');
            const email = emailInput.value.trim();
            
            if (validateEmail(email)) {
                // Simulate form submission with proper visual feedback
                const originalText = submitBtn.textContent;
                const originalBg = submitBtn.style.background;
                
                submitBtn.textContent = 'Subscribing...';
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.7';
                
                setTimeout(function() {
                    submitBtn.textContent = 'Subscribed!';
                    submitBtn.style.background = 'var(--color-success)';
                    submitBtn.style.opacity = '1';
                    emailInput.value = '';
                    
                    showNotification('Successfully subscribed to newsletter!', 'success');
                    
                    setTimeout(function() {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = originalBg;
                    }, 2000);
                }, 1000);
            } else {
                showFormError('Please enter a valid email address');
            }
        });
    }
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFormError(message) {
    // Remove existing error message
    const existingError = document.querySelector('.form-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Create new error message
    const errorMsg = document.createElement('div');
    errorMsg.className = 'form-error';
    errorMsg.style.cssText = `
        color: var(--color-error);
        font-size: var(--font-size-sm);
        margin-top: var(--space-8);
        padding: var(--space-8);
        background: rgba(var(--color-error-rgb), 0.1);
        border-radius: var(--radius-sm);
        border: 1px solid rgba(var(--color-error-rgb), 0.2);
    `;
    errorMsg.textContent = message;
    newsletterForm.appendChild(errorMsg);
    
    // Remove error message after 3 seconds
    setTimeout(function() {
        if (errorMsg && errorMsg.parentNode) {
            errorMsg.remove();
        }
    }, 3000);
}

// Enhanced scroll animations
function initScrollAnimations() {
    console.log('Initializing scroll animations...');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once visible for better performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add animation classes and observe elements
    const animatedElements = [
        { selector: '.feature-card', animation: 'fade-in' },
        { selector: '.pricing-card', animation: 'fade-in' },
        { selector: '.testimonial-card', animation: 'slide-in-left' },
        { selector: '.faq-item', animation: 'fade-in' },
        { selector: '.hero-stats .stat', animation: 'fade-in' }
    ];
    
    animatedElements.forEach(({ selector, animation }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            element.classList.add(animation);
            element.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(element);
        });
    });
}

// Fixed smooth scrolling for navigation links
function initSmoothScrolling() {
    console.log('Initializing smooth scrolling...');
    
    const navLinks = document.querySelectorAll('a[href^="#"]');
    console.log('Found navigation links:', navLinks.length);
    
    navLinks.forEach((link, index) => {
        const targetId = link.getAttribute('href');
        console.log(`Setting up smooth scroll for link ${index}: ${targetId}`);
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetElement = document.querySelector(targetId);
            console.log(`Navigating to: ${targetId}`, targetElement);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                console.log(`Scrolling to position: ${offsetPosition}`);
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    if (mobileMenuToggle) {
                        mobileMenuToggle.classList.remove('active');
                        mobileMenuToggle.setAttribute('aria-expanded', 'false');
                    }
                }
            } else {
                console.warn(`Target element not found: ${targetId}`);
            }
        });
    });
}

// Enhanced CTA Button handling
function initCTAButtons() {
    console.log('Initializing CTA buttons...');
    
    const ctaButtons = document.querySelectorAll('.btn');
    console.log('Found buttons:', ctaButtons.length);
    
    ctaButtons.forEach((button, index) => {
        const text = button.textContent.toLowerCase().trim();
        console.log(`Button ${index} text: "${text}"`);
        
        // Add ripple effect and handle CTA actions
        button.addEventListener('click', function(e) {
            // Don't prevent default for form submit buttons
            if (!this.closest('form')) {
                createRippleEffect(e, this);
            }
            
            // Handle specific CTA actions
            if (text.includes('start') && text.includes('trial')) {
                handleCTAClick('start-trial');
            } else if (text.includes('watch') && text.includes('demo')) {
                handleCTAClick('watch-demo');
            } else if (text.includes('choose') && text.includes('plan')) {
                handleCTAClick('choose-plan');
            } else if (text.includes('login')) {
                handleCTAClick('login');
            }
        });
        
        // Add keyboard support
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

function createRippleEffect(event, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        z-index: 1;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple && ripple.parentNode) {
            ripple.remove();
        }
    }, 600);
}

function handleCTAClick(action) {
    console.log(`CTA clicked: ${action}`);
    
    // Simulate different actions with appropriate feedback
    if (action === 'start-trial') {
        showNotification('Free trial started! Check your email for setup instructions.', 'success');
    } else if (action === 'watch-demo') {
        showNotification('Demo video will be available soon!', 'info');
    } else if (action === 'choose-plan') {
        showNotification('Redirecting to checkout...', 'info');
    } else if (action === 'login') {
        showNotification('Redirecting to login page...', 'info');
    }
}

// Enhanced notification system with dark mode support
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    
    const bgColor = type === 'success' ? 'var(--color-success)' : 
                   type === 'error' ? 'var(--color-error)' : 
                   'var(--brand-primary)';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--card-bg);
        color: var(--text-primary);
        padding: var(--space-16) var(--space-24);
        border-radius: var(--radius-lg);
        box-shadow: 0 10px 30px var(--shadow-color);
        border-left: 4px solid ${bgColor};
        backdrop-filter: blur(10px);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification && notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 4000);
}

// Add necessary CSS for mobile menu and animations
const additionalCSS = document.createElement('style');
additionalCSS.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-menu.active {
        display: flex;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        flex-direction: column;
        background: var(--card-bg);
        backdrop-filter: blur(20px);
        padding: var(--space-16);
        border-top: 1px solid var(--card-border);
        box-shadow: 0 4px 20px var(--shadow-color);
        gap: var(--space-16);
        z-index: 999;
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
        }
        
        .nav-actions {
            display: none;
        }
        
        .nav-menu.active {
            display: flex;
        }
        
        .nav-menu.active .nav-link {
            padding: var(--space-12);
            border-radius: var(--radius-base);
            transition: background var(--duration-fast) ease;
        }
        
        .nav-menu.active .nav-link:hover {
            background: rgba(var(--brand-primary-rgb), 0.1);
        }
    }
    
    /* Improve focus visibility for accessibility */
    .btn:focus-visible,
    .carousel-btn:focus-visible,
    .carousel-dot:focus-visible,
    .faq-question:focus-visible {
        outline: 2px solid var(--brand-primary);
        outline-offset: 2px;
    }
    
    /* Ensure proper contrast for interactive elements */
    .carousel-btn:focus,
    .carousel-dot:focus,
    .faq-question:focus {
        box-shadow: 0 0 0 3px rgba(var(--brand-primary-rgb), 0.3);
    }
    
    /* Fix FAQ answer visibility */
    .faq-item.active .faq-answer {
        max-height: 300px;
        padding-bottom: var(--space-24);
    }
    
    .faq-answer {
        transition: max-height 0.3s ease, padding-bottom 0.3s ease;
    }
`;
document.head.appendChild(additionalCSS);

// Enhanced accessibility improvements
document.addEventListener('DOMContentLoaded', function() {
    console.log('Setting up accessibility features...');
    
    // Add keyboard navigation for carousel
    document.addEventListener('keydown', function(e) {
        if (document.activeElement && document.activeElement.closest('.testimonials-carousel')) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goToPreviousTestimonial();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                goToNextTestimonial();
            }
        }
    });
    
    // Add ARIA labels to carousel buttons
    const carouselBtns = document.querySelectorAll('.carousel-btn');
    carouselBtns.forEach((btn) => {
        if (btn.classList.contains('carousel-btn--prev')) {
            btn.setAttribute('aria-label', 'Previous testimonial');
        } else {
            btn.setAttribute('aria-label', 'Next testimonial');
        }
        btn.setAttribute('role', 'button');
    });
    
    // Add proper ARIA labels to pricing cards
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach((card, index) => {
        const planName = card.querySelector('.plan-name');
        if (planName) {
            card.setAttribute('aria-label', `${planName.textContent} pricing plan`);
        }
    });
    
    // Improve mobile menu accessibility
    if (mobileMenuToggle) {
        mobileMenuToggle.setAttribute('aria-label', 'Toggle navigation menu');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('role', 'button');
    }
    
    // Add proper form labels
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        if (!input.getAttribute('aria-label') && !input.id) {
            input.setAttribute('aria-label', 'Email address');
        }
    });
});

// Error handling with better user feedback
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    showNotification('Something went wrong. Please refresh the page.', 'error');
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Log successful initialization
console.log('ADmyBRAND AI Suite JavaScript initialized successfully with comprehensive dark mode support and bug fixes');