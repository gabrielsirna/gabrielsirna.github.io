// Main application logic

class PortfolioApp {

    constructor() {
        this.animationEngine = new AnimationEngine();
        this.galaxy = null;
        this.liquidEther = null; // Add LiquidEther reference
        this.currentSection = 'home';
        this.isScrolling = false;
        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        this.setupTheme();
        this.setupNavigation();
        this.setupGalaxy();
        this.setupLiquidEther(); // Add LiquidEther initialization
        this.setupScrollEffects();
        this.setupContactForm();
        this.setupRippleEffects();
        this.setupMagneticEffects();
        this.setupBackToTop();

        // Initialize scroll animations
        this.animationEngine.observeScrollElements();

        console.log('Portfolio app initialized');
    }

    setupTheme() {
        const themeToggle = document.getElementById('theme-toggle');
        const body = document.body;

        // Load saved theme or default to dark
        const savedTheme = this.getStoredTheme() || 'dark';
        this.setTheme(savedTheme);

        themeToggle?.addEventListener('click', () => {
            const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            this.setTheme(newTheme);
            this.storeTheme(newTheme);
        });
    }

    setTheme(theme) {
        const body = document.body;
        if (theme === 'dark') {
            body.classList.add('dark-mode');
        } else {
            body.classList.remove('dark-mode');
        }
    }

    getStoredTheme() {
        try {
            // Use a JavaScript variable instead of localStorage
            return window.portfolioTheme || 'dark';
        } catch {
            return 'dark';
        }
    }

    storeTheme(theme) {
        try {
            // Store theme in a JavaScript variable instead of localStorage
            window.portfolioTheme = theme;
        } catch {
            // Silent fail
        }
    }

    setupNavigation() {
        const nav = document.getElementById('nav');
        const navLinks = document.querySelectorAll('.nav-link');
        const mobileToggle = document.getElementById('mobile-menu-toggle');
        const navMenu = document.getElementById('nav-menu');

        // Show/hide navigation on scroll
        let lastScrollTop = 0;
        let scrollTimeout;

        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > 100) {
                nav.classList.add('nav-visible');
            } else {
                nav.classList.remove('nav-visible');
            }

            // Update active section
            this.updateActiveSection();
            lastScrollTop = scrollTop;
        };

        window.addEventListener('scroll', () => {
            if (!this.isScrolling) {
                requestAnimationFrame(handleScroll);
                this.isScrolling = true;
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    this.isScrolling = false;
                }, 100);
            }
        });

        // Smooth scroll navigation
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    this.animationEngine.smoothScrollTo(targetElement, 800);
                }
            });
        });

        // Mobile menu toggle
        mobileToggle?.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        // Scroll indicator click
        const scrollIndicator = document.querySelector('.scroll-arrow');
        scrollIndicator?.addEventListener('click', () => {
            this.animationEngine.smoothScrollTo('#about', 800);
        });

        // About Me button click
        const aboutBtn = document.getElementById('about-btn');
        aboutBtn?.addEventListener('click', () => {
            this.animationEngine.smoothScrollTo('#about', 800);
        });
    }

    updateActiveSection() {
        const sections = ['home', 'about', 'projects', 'contact'];
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollPosition = window.pageYOffset + 100;

        sections.forEach((sectionId, index) => {
            const section = document.getElementById(sectionId);

            if (section) {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    // Remove active class from all links
                    navLinks.forEach(link => link.classList.remove('active'));

                    // Add active class to current section link
                    const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }

                    this.currentSection = sectionId;
                }
            }
        });
    }

    setupGalaxy() {
        const galaxyContainer = document.getElementById('galaxy-container');

        if (galaxyContainer && window.Galaxy) {
            try {
                this.galaxy = new Galaxy(galaxyContainer, {
                    focal: [0.5, 0.5],
                    rotation: [1.0, 0.0],
                    starSpeed: 0.5,
                    density: 1.5,
                    hueShift: 240,
                    speed: 1.0,
                    mouseInteraction: true,
                    glowIntensity: 0.5,
                    saturation: 0.8,
                    mouseRepulsion: true,
                    repulsionStrength: 2,
                    twinkleIntensity: 0.3,
                    rotationSpeed: 0.1,
                    autoCenterRepulsion: 0,
                    transparent: true
                });
            } catch (error) {
                console.error('Failed to initialize Galaxy:', error);
                // Fallback: add a gradient background
                galaxyContainer.style.background = `
                    radial-gradient(circle at 30% 50%, rgba(108, 99, 255, 0.3) 0%, transparent 50%),
                    radial-gradient(circle at 70% 50%, rgba(50, 184, 198, 0.3) 0%, transparent 50%),
                    linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)
                `;
            }
        }
    }

    // NEW METHOD: Setup LiquidEther Background for About Section
    setupLiquidEther() {
        const liquidEtherContainer = document.getElementById('liquidEtherBg');

        if (!liquidEtherContainer) {
            console.warn('LiquidEther container not found');
            return;
        }

        // Check if THREE.js is loaded
        if (typeof THREE === 'undefined') {
            console.error('THREE.js is required for LiquidEther. Please include THREE.js before liquidether.js');
            return;
        }

        // Check if LiquidEther class is available
        if (typeof LiquidEther === 'undefined') {
            console.error('LiquidEther class not found. Please include liquidether.js');
            return;
        }

        try {
            // Initialize LiquidEther with custom options
            this.liquidEther = new LiquidEther(liquidEtherContainer, {
                // Purple-pink gradient matching your site theme
                colors: ['#5227FF', '#FF9FFC', '#B19EEF'],

                // Mouse interaction strength
                mouseForce: 20,
                cursorSize: 100,

                // Simulation quality (0.5 is good balance between quality and performance)
                resolution: 0.5,

                // Auto demo mode - cursor moves automatically when idle
                autoDemo: true,
                autoSpeed: 0.5,
                autoIntensity: 2.2,
                autoResumeDelay: 3000, // Resume auto mode after 3 seconds of no interaction

                // Smooth transitions
                takeoverDuration: 0.25,
                autoRampDuration: 0.6,

                // Physics settings for high quality rendering
                iterationsPoisson: 32,
                iterationsViscous: 32,
                BFECC: true,
                isViscous: false,
                isBounce: false,
                dt: 0.014
            });

            // Performance optimization: Pause when About section is not visible
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            this.liquidEther.start();
                        } else {
                            this.liquidEther.pause();
                        }
                    });
                }, { 
                    threshold: 0.1,
                    rootMargin: '50px' // Start rendering slightly before section is visible
                });

                observer.observe(aboutSection);
            }

            console.log('✅ LiquidEther background initialized successfully');

        } catch (error) {
            console.error('Error initializing LiquidEther:', error);
        }
    }

    setupScrollEffects() {
        // Setup parallax effects for certain elements
        const parallaxElements = document.querySelectorAll('.parallax');
        parallaxElements.forEach(element => {
            this.animationEngine.addParallaxEffect(element, 0.3);
        });

        // Add entrance animations with delays
        const skillCategories = document.querySelectorAll('.skill-category');
        skillCategories.forEach((category, index) => {
            category.style.setProperty('--delay-base', `${index * 0.1}s`);
        });

        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            card.style.setProperty('--delay-base', `${index * 0.1}s`);
        });
    }

    setupContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = form?.querySelector('.submit-btn');
  const btnText = submitBtn?.querySelector('.btn-text');
  const btnLoading = submitBtn?.querySelector('.btn-loading');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    // Basic validation
    if (!name || !email || !message) {
      this.showFormMessage('Please fill in all fields.', 'error');
      this.animationEngine.shakeElement(form);
      return;
    }

    if (!this.isValidEmail(email)) {
      this.showFormMessage('Please enter a valid email address.', 'error');
      this.animationEngine.shakeElement(form.querySelector('#email'));
      return;
    }

    // Show loading state
    if (submitBtn && btnText && btnLoading) {
      submitBtn.disabled = true;
      btnText.style.display = 'none';
      btnLoading.style.display = 'inline';
    }

    try {
      // REAL submission to FormSubmit
      await fetch('https://formsubmit.co/gabriel.sirna@gmail.com', {
        method: 'POST',
        body: formData
      });

      this.showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
      form.reset();
    } catch (error) {
      console.error('Form submit error:', error);
      this.showFormMessage('Failed to send message. Please try again.', 'error');
    } finally {
      if (submitBtn && btnText && btnLoading) {
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
      }
    }
  });

  // Real-time validation
  const inputs = form?.querySelectorAll('.form-input');
  inputs?.forEach(input => {
    input.addEventListener('blur', () => {
      this.validateInput(input);
    });
  });
}

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validateInput(input) {
        const value = input.value.trim();
        const isValid = input.type === 'email' ? this.isValidEmail(value) : value.length > 0;

        if (isValid) {
            input.style.borderColor = 'var(--color-success)';
        } else {
            input.style.borderColor = 'var(--color-error)';
        }
    }

    showFormMessage(message, type = 'info') {
        // Remove existing message
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageEl = document.createElement('div');
        messageEl.className = `form-message status status--${type}`;
        messageEl.textContent = message;

        const form = document.getElementById('contact-form');
        form.appendChild(messageEl);

        // Auto remove after 5 seconds
        setTimeout(() => {
            messageEl.remove();
        }, 5000);
    }

    setupRippleEffects() {
        const rippleButtons = document.querySelectorAll('.ripple-btn');
        rippleButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.animationEngine.createRipple(e);
            });
        });
    }

    setupMagneticEffects() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            this.animationEngine.addMagneticEffect(link, 0.2);
        });

        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach(link => {
            this.animationEngine.addMagneticEffect(link, 0.3);
        });
    }

    setupBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn?.addEventListener('click', () => {
            this.animationEngine.smoothScrollTo('#home', 800);
        });
    }

    // Cleanup method
    destroy() {
        if (this.galaxy) {
            this.galaxy.destroy();
        }

        // Cleanup LiquidEther
        if (this.liquidEther && typeof this.liquidEther.dispose === 'function') {
            this.liquidEther.dispose();
        }

        if (this.animationEngine) {
            this.animationEngine.destroy();
        }
    }
}

// Initialize the app
let portfolioApp;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        portfolioApp = new PortfolioApp();
    });
} else {
    portfolioApp = new PortfolioApp();
}

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioApp;
} else {
    window.PortfolioApp = PortfolioApp;
}

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (portfolioApp) {
        portfolioApp.destroy();
    }
});
