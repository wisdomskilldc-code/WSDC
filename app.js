// WSDC Consultancy Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    console.log('WSDC Consultancy website loading...');
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // Smooth Scrolling for Navigation Links
    const navigationLinks = document.querySelectorAll('.nav-links a, .footer-nav a');
    
    navigationLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal anchor links
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (navLinks && navLinks.classList.contains('active')) {
                        navLinks.classList.remove('active');
                        if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
                    }
                }
            }
        });
    });

    // Consultation Modal Functionality
    function showConsultationModal() {
        console.log('Opening WSDC consultation modal...');
        
        // Remove any existing modal
        const existingModal = document.querySelector('.modal-overlay');
        if (existingModal) {
            document.body.removeChild(existingModal);
        }
        
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(46, 76, 61, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        // Create modal content
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        modalContent.style.cssText = `
            background-color: #F8F5E6;
            padding: 40px;
            border-radius: 12px;
            max-width: 500px;
            width: 90%;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            transform: translateY(30px);
            transition: transform 0.3s ease;
            position: relative;
        `;

        modalContent.innerHTML = `
            <h3 style="font-family: 'Playfair Display', serif; color: #2E4C3D; margin-bottom: 20px; font-size: 28px; font-weight: 600;">Connect with WSDC Consultancy</h3>
            <p style="font-family: 'Lora', serif; color: rgba(46, 76, 61, 0.8); margin-bottom: 30px; line-height: 1.6; font-size: 16px;">
                Thank you for your interest in our productivity consulting services. We specialize in helping organizations across public, private, and non-profit sectors achieve operational excellence.
            </p>
            <div style="margin-bottom: 30px; text-align: left; background: rgba(46, 76, 61, 0.05); padding: 20px; border-radius: 8px;">
                <p style="font-family: 'Lora', serif; color: #2E4C3D; margin-bottom: 10px; font-size: 16px;"><strong>📞 Direct Contact:</strong> +91 9403566484</p>
                <p style="font-family: 'Lora', serif; color: #2E4C3D; margin-bottom: 10px; font-size: 16px;"><strong>✉️ Email:</strong> wisdomskilldc@gmail.com</p>
                <p style="font-family: 'Lora', serif; color: #2E4C3D; margin-bottom: 10px; font-size: 16px;"><strong>📱 WhatsApp:</strong> +91 9403566484</p>
                <p style="font-family: 'Lora', serif; color: #2E4C3D; margin-bottom: 0; font-size: 16px;"><strong>🏢 Location:</strong> Ambarnath East, Thane, Mumbai</p>
            </div>
            <div style="margin-bottom: 20px;">
                <button class="modal-call-btn" style="
                    background-color: #CD7F32;
                    color: #F8F5E6;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 8px;
                    font-family: 'Playfair Display', serif;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-right: 15px;
                    box-shadow: 0 4px 15px rgba(205, 127, 50, 0.3);
                ">📞 Call Now</button>
                <button class="modal-whatsapp-btn" style="
                    background-color: #25D366;
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 8px;
                    font-family: 'Playfair Display', serif;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-right: 15px;
                    box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
                ">📱 WhatsApp</button>
            </div>
            <div style="margin-bottom: 20px;">
                <button class="modal-email-btn" style="
                    background-color: transparent;
                    color: #CD7F32;
                    border: 2px solid #CD7F32;
                    padding: 12px 25px;
                    border-radius: 8px;
                    font-family: 'Playfair Display', serif;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    width: 100%;
                ">✉️ Send Email</button>
            </div>
            <button class="modal-close" style="
                background-color: transparent;
                color: #2E4C3D;
                border: 1px solid rgba(46, 76, 61, 0.3);
                padding: 10px 20px;
                border-radius: 6px;
                font-family: 'Lora', serif;
                font-size: 14px;
                cursor: pointer;
                transition: all 0.3s ease;
            ">Close</button>
        `;

        modalOverlay.appendChild(modalContent);
        document.body.appendChild(modalOverlay);

        // Animate modal in
        setTimeout(() => {
            modalOverlay.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        }, 10);

        // Add functionality to buttons
        const callBtn = modalContent.querySelector('.modal-call-btn');
        const whatsappBtn = modalContent.querySelector('.modal-whatsapp-btn');
        const emailBtn = modalContent.querySelector('.modal-email-btn');
        const closeBtn = modalContent.querySelector('.modal-close');

        // Call button functionality and hover
        callBtn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#b8682a';
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 6px 20px rgba(205, 127, 50, 0.4)';
        });

        callBtn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#CD7F32';
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 15px rgba(205, 127, 50, 0.3)';
        });

        callBtn.addEventListener('click', function() {
            window.location.href = 'tel:+919403566484';
        });

        // WhatsApp button functionality and hover
        whatsappBtn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#1faa52';
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.4)';
        });

        whatsappBtn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#25D366';
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 15px rgba(37, 211, 102, 0.3)';
        });

        whatsappBtn.addEventListener('click', function() {
            window.open('https://wa.me/919403566484?text=Hello%2C%20I%20would%20like%20to%20discuss%20productivity%20consulting%20services%20for%20my%20organization.', '_blank');
        });

        // Email button functionality and hover
        emailBtn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#CD7F32';
            this.style.color = '#F8F5E6';
        });

        emailBtn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'transparent';
            this.style.color = '#CD7F32';
        });

        emailBtn.addEventListener('click', function() {
            window.location.href = 'mailto:wisdomskilldc@gmail.com?subject=Productivity Consulting Inquiry&body=Hello WSDC Consultancy Team,%0D%0A%0D%0AI am interested in your productivity consulting services for our organization.%0D%0A%0D%0APlease provide more information about:%0D%0A- Management Consultancy Services%0D%0A- Business Consultancy Services%0D%0A- Data Analysis Services%0D%0A%0D%0AOrganization Details:%0D%0AName: %0D%0ASector: (Public/Private/Non-Profit)%0D%0AContact: %0D%0A%0D%0AThank you.';
        });

        // Close button hover
        closeBtn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(46, 76, 61, 0.1)';
        });

        closeBtn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'transparent';
        });

        // Handle close button
        function closeModal() {
            modalOverlay.style.opacity = '0';
            modalContent.style.transform = 'translateY(30px)';
            setTimeout(() => {
                if (document.body.contains(modalOverlay)) {
                    document.body.removeChild(modalOverlay);
                }
            }, 300);
        }

        closeBtn.addEventListener('click', closeModal);
        
        // Close modal when clicking overlay
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        // Close modal with Escape key
        const escapeHandler = function(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }

    // Consultation Button Handlers - Fixed with better targeting
    function attachConsultationHandlers() {
        console.log('Attaching consultation handlers...');
        
        // Wait for DOM to be fully loaded
        setTimeout(() => {
            // Target specific buttons by class and text content
            const buttons = document.querySelectorAll('button, .btn');
            
            buttons.forEach(button => {
                const buttonText = button.textContent.trim().toLowerCase();
                console.log('Found button:', buttonText);
                
                // Check for consultation-related buttons
                if (buttonText.includes('get expert consultation') || 
                    buttonText.includes('contact us now') || 
                    buttonText.includes('start your consultation')) {
                    
                    console.log('Adding click handler to:', buttonText);
                    
                    button.addEventListener('click', function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        console.log('Consultation button clicked:', buttonText);
                        showConsultationModal();
                        return false;
                    });
                }
            });
            
            // Additional specific targeting
            const heroButton = document.querySelector('.hero-cta');
            const contactButton = document.querySelector('.contact-btn');
            
            if (heroButton) {
                console.log('Adding hero button handler');
                heroButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Hero consultation button clicked');
                    showConsultationModal();
                    return false;
                });
            }
            
            if (contactButton) {
                console.log('Adding contact button handler');
                contactButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Contact consultation button clicked');
                    showConsultationModal();
                    return false;
                });
            }
        }, 100);
    }

    // Attach consultation handlers
    attachConsultationHandlers();

    // Header Scroll Effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-category, .testimonial-card, .about-content, .hero-content, .sector-item, .metric-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Enhanced sector item interactions
    const sectorItems = document.querySelectorAll('.sector-item');
    sectorItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.05)';
            this.style.boxShadow = '0 12px 30px rgba(46, 76, 61, 0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 15px rgba(46, 76, 61, 0.1)';
        });
    });

    // Enhanced service category interactions
    const serviceCategories = document.querySelectorAll('.service-category');
    serviceCategories.forEach(category => {
        category.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        category.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add testimonial card hover effects
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 40px rgba(205, 127, 50, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Metric card animation
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .service-category,
        .testimonial-card,
        .about-content,
        .hero-content,
        .sector-item,
        .metric-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .header.scrolled {
            background-color: rgba(46, 76, 61, 0.95);
            backdrop-filter: blur(10px);
        }
        
        .nav-links.active {
            display: flex;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background-color: #2E4C3D;
            flex-direction: column;
            padding: 20px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        .mobile-menu-btn.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .mobile-menu-btn.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-btn.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
        
        @media (max-width: 768px) {
            .nav-links {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);

    // Add subtle parallax effect to hero section
    const hero = document.querySelector('.hero');
    const productivityIcon = document.querySelector('.productivity-icon');
    
    if (hero && productivityIcon) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.2;
            
            if (scrolled < hero.offsetHeight) {
                productivityIcon.style.transform = `translateY(${rate}px) scale(1)`;
            }
        });
    }

    // Counter animation for metrics
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + (target === 95 ? '%' : target === 100 ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (target === 95 ? '%' : target === 100 ? '+' : '');
            }
        }, 16);
    }

    // Animate metrics when they come into view
    const metricObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const metricValue = entry.target.querySelector('.metric-value');
                if (metricValue && !metricValue.classList.contains('animated')) {
                    metricValue.classList.add('animated');
                    const text = metricValue.textContent;
                    const number = parseInt(text);
                    metricValue.textContent = '0';
                    animateCounter(metricValue, number);
                }
            }
        });
    }, { threshold: 0.5 });

    metricCards.forEach(card => {
        metricObserver.observe(card);
    });

    // Add loading animation for visual elements
    const visualElements = document.querySelectorAll('.sector-item, .metric-card');
    visualElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100 + 500);
    });

    // Social media link tracking (for analytics if needed)
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function() {
            const platform = this.querySelector('span:last-child').textContent;
            console.log(`Social media click: ${platform}`);
        });
    });

    // Service item expansion on mobile
    if (window.innerWidth <= 768) {
        const serviceItems = document.querySelectorAll('.service-item');
        serviceItems.forEach(item => {
            const title = item.querySelector('h4');
            const description = item.querySelector('p');
            
            if (title && description) {
                description.style.display = 'none';
                title.style.cursor = 'pointer';
                title.addEventListener('click', function() {
                    const isVisible = description.style.display !== 'none';
                    description.style.display = isVisible ? 'none' : 'block';
                    title.style.color = isVisible ? '#2E4C3D' : '#CD7F32';
                });
            }
        });
    }

    console.log('WSDC Consultancy - Productivity Excellence Website Loaded Successfully');
});