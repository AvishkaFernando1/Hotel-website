/* ========================================
   LUXURY HOTELS - MAIN JAVASCRIPT FILE
   Pure Vanilla JavaScript
======================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // === MOBILE MENU TOGGLE ===
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }
    
    // === FOOTER YEAR ===
    const yearElements = document.querySelectorAll('#year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
    
    // === ROOM FILTERING (Rooms Page) ===
    const filterButtons = document.querySelectorAll('.filter-btn');
    const roomCards = document.querySelectorAll('.room-card[data-category]');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                // Show/hide room cards based on filter
                roomCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        // Add fade-in animation
                        setTimeout(() => {
                            card.style.opacity = '1';
                        }, 10);
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // === CONTACT FORM SUBMISSION ===
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('success-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show success message
            if (successMessage) {
                successMessage.style.display = 'block';
                
                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Reset form
                contactForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }
        });
    }
    
    // === BOOKING FORM MULTI-STEP ===
    const bookingForm = document.getElementById('bookingForm');
    const formSteps = document.querySelectorAll('.form-step');
    const stepIndicators = document.querySelectorAll('.step');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    let currentStep = 1;
    
    if (bookingForm) {
        // Update form display
        function updateFormDisplay() {
            // Hide all steps
            formSteps.forEach(step => step.classList.remove('active'));
            // Show current step
            const currentFormStep = document.querySelector(`.form-step[data-step="${currentStep}"]`);
            if (currentFormStep) {
                currentFormStep.classList.add('active');
            }
            
            // Update step indicators
            stepIndicators.forEach((indicator, index) => {
                if (index + 1 <= currentStep) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
            
            // Update buttons
            if (prevBtn) {
                prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-block';
            }
            
            if (nextBtn && submitBtn) {
                if (currentStep === 3) {
                    nextBtn.style.display = 'none';
                    submitBtn.style.display = 'inline-block';
                } else {
                    nextBtn.style.display = 'inline-block';
                    submitBtn.style.display = 'none';
                }
            }
        }
        
        // Validate current step
        function validateStep() {
            const currentFormStep = document.querySelector(`.form-step[data-step="${currentStep}"]`);
            if (!currentFormStep) return false;
            
            const inputs = currentFormStep.querySelectorAll('input[required], select[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ef4444';
                } else {
                    input.style.borderColor = '#d1d5db';
                }
            });
            
            return isValid;
        }
        
        // Next button click
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                if (validateStep()) {
                    if (currentStep === 2) {
                        updateBookingSummary();
                    }
                    currentStep++;
                    updateFormDisplay();
                } else {
                    alert('Please fill in all required fields');
                }
            });
        }
        
        // Previous button click
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                currentStep--;
                updateFormDisplay();
            });
        }
        
        // Calculate total price
        const checkIn = document.getElementById('checkIn');
        const checkOut = document.getElementById('checkOut');
        const roomType = document.getElementById('roomType');
        const totalPrice = document.getElementById('totalPrice');
        const priceAmount = document.getElementById('priceAmount');
        
        function calculateTotal() {
            if (checkIn && checkOut && roomType && checkIn.value && checkOut.value && roomType.value) {
                const checkInDate = new Date(checkIn.value);
                const checkOutDate = new Date(checkOut.value);
                const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
                
                const selectedOption = roomType.options[roomType.selectedIndex];
                const price = parseInt(selectedOption.getAttribute('data-price')) || 0;
                
                if (nights > 0 && price > 0) {
                    const total = nights * price;
                    if (priceAmount) {
                        priceAmount.textContent = total;
                    }
                    if (totalPrice) {
                        totalPrice.style.display = 'block';
                    }
                } else {
                    if (totalPrice) {
                        totalPrice.style.display = 'none';
                    }
                }
            }
        }
        
        if (checkIn) checkIn.addEventListener('change', calculateTotal);
        if (checkOut) checkOut.addEventListener('change', calculateTotal);
        if (roomType) roomType.addEventListener('change', calculateTotal);
        
        // Set minimum date for check-in
        if (checkIn) {
            const today = new Date().toISOString().split('T')[0];
            checkIn.setAttribute('min', today);
        }
        
        // Update check-out minimum when check-in changes
        if (checkIn && checkOut) {
            checkIn.addEventListener('change', function() {
                checkOut.setAttribute('min', this.value);
                if (checkOut.value && checkOut.value < this.value) {
                    checkOut.value = '';
                }
            });
        }
        
        // Update booking summary
        function updateBookingSummary() {
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const emailBooking = document.getElementById('emailBooking').value;
            const checkInValue = checkIn.value;
            const checkOutValue = checkOut.value;
            const roomTypeValue = roomType.options[roomType.selectedIndex].text;
            const guests = document.getElementById('guests').value;
            const total = priceAmount.textContent;
            
            const summaryHTML = `
                <p><strong>Guest:</strong> ${firstName} ${lastName}</p>
                <p><strong>Email:</strong> ${emailBooking}</p>
                <p><strong>Check-in:</strong> ${new Date(checkInValue).toLocaleDateString()}</p>
                <p><strong>Check-out:</strong> ${new Date(checkOutValue).toLocaleDateString()}</p>
                <p><strong>Room:</strong> ${roomTypeValue}</p>
                <p><strong>Guests:</strong> ${guests}</p>
                <p style="padding-top: 10px; border-top: 1px solid #93c5fd; margin-top: 10px; font-size: 18px;">
                    <strong>Total Amount:</strong> <span style="color: var(--primary-color); font-size: 20px;">$${total}</span>
                </p>
            `;
            
            const finalSummary = document.getElementById('finalSummary');
            if (finalSummary) {
                finalSummary.innerHTML = summaryHTML;
            }
        }
        
        // Form submission
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateStep()) {
                // Get form data
                const formData = {
                    firstName: document.getElementById('firstName').value,
                    lastName: document.getElementById('lastName').value,
                    email: document.getElementById('emailBooking').value,
                    phone: document.getElementById('phoneBooking').value,
                    checkIn: checkIn.value,
                    checkOut: checkOut.value,
                    roomType: roomType.options[roomType.selectedIndex].text,
                    guests: document.getElementById('guests').value,
                    specialRequests: document.getElementById('specialRequests').value,
                    total: priceAmount.textContent
                };
                
                // Hide form, show confirmation
                bookingForm.style.display = 'none';
                const bookingComplete = document.getElementById('bookingComplete');
                
                if (bookingComplete) {
                    // Update confirmation details
                    const confirmEmail = document.getElementById('confirmEmail');
                    if (confirmEmail) {
                        confirmEmail.textContent = formData.email;
                    }
                    
                    const summaryContent = document.getElementById('summaryContent');
                    if (summaryContent) {
                        summaryContent.innerHTML = `
                            <p><strong>Guest:</strong> ${formData.firstName} ${formData.lastName}</p>
                            <p><strong>Email:</strong> ${formData.email}</p>
                            <p><strong>Check-in:</strong> ${new Date(formData.checkIn).toLocaleDateString()}</p>
                            <p><strong>Check-out:</strong> ${new Date(formData.checkOut).toLocaleDateString()}</p>
                            <p><strong>Room:</strong> ${formData.roomType}</p>
                            <p><strong>Guests:</strong> ${formData.guests}</p>
                            <p style="font-size: 18px; margin-top: 15px;"><strong>Total:</strong> <span style="color: var(--primary-color); font-size: 24px;">$${formData.total}</span></p>
                        `;
                    }
                    
                    bookingComplete.style.display = 'block';
                    
                    // Scroll to top
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
                
                console.log('Booking submitted:', formData);
            } else {
                alert('Please fill in all required fields');
            }
        });
        
        // Initialize form display
        updateFormDisplay();
    }
    
    // === CARD NUMBER FORMATTING ===
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    // === EXPIRY DATE FORMATTING ===
    const expiryDate = document.getElementById('expiryDate');
    if (expiryDate) {
        expiryDate.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
    
    // === SMOOTH SCROLL FOR ANCHOR LINKS ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // === FADE-IN ANIMATION ON SCROLL ===
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards
    document.querySelectorAll('.feature-card, .room-card, .value-card, .stat-card, .contact-card, .testimonial-card, .offer-card, .gallery-item').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // === GALLERY LIGHTBOX EFFECT ===
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                // Create lightbox
                const lightbox = document.createElement('div');
                lightbox.className = 'lightbox';
                lightbox.innerHTML = `
                    <div class="lightbox-content">
                        <span class="lightbox-close">&times;</span>
                        <img src="${img.src}" alt="${img.alt}">
                    </div>
                `;
                
                // Add styles
                lightbox.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.95);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    animation: fadeIn 0.3s ease;
                `;
                
                const content = lightbox.querySelector('.lightbox-content');
                content.style.cssText = `
                    max-width: 90%;
                    max-height: 90%;
                    position: relative;
                `;
                
                const close = lightbox.querySelector('.lightbox-close');
                close.style.cssText = `
                    position: absolute;
                    top: -40px;
                    right: 0;
                    color: white;
                    font-size: 40px;
                    cursor: pointer;
                    z-index: 10001;
                `;
                
                const lightboxImg = lightbox.querySelector('img');
                lightboxImg.style.cssText = `
                    max-width: 100%;
                    max-height: 90vh;
                    border-radius: 12px;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                `;
                
                document.body.appendChild(lightbox);
                document.body.style.overflow = 'hidden';
                
                // Close on click
                close.addEventListener('click', () => {
                    lightbox.remove();
                    document.body.style.overflow = 'auto';
                });
                
                lightbox.addEventListener('click', (e) => {
                    if (e.target === lightbox) {
                        lightbox.remove();
                        document.body.style.overflow = 'auto';
                    }
                });
            }
        });
    });
    
    // === TESTIMONIALS SLIDER AUTO-PLAY ===
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    let currentTestimonial = 0;
    
    function highlightTestimonial() {
        testimonialCards.forEach((card, index) => {
            if (index === currentTestimonial) {
                card.style.transform = 'scale(1.05) translateY(-5px)';
                card.style.boxShadow = '0 30px 70px rgba(0, 0, 0, 0.35)';
            } else {
                card.style.transform = '';
                card.style.boxShadow = '';
            }
        });
        
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    }
    
    if (testimonialCards.length > 0) {
        setInterval(highlightTestimonial, 3000);
    }
    
    // === PARALLAX SCROLLING EFFECT ===
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero::before, .page-header::before');
        
        parallaxElements.forEach(element => {
            if (element) {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            }
        });
    });
    
    // === NUMBER COUNTER ANIMATION (Stats) ===
    const statNumbers = document.querySelectorAll('.stat-number');
    const animatedNumbers = new Set();
    
    function animateNumber(element) {
        if (animatedNumbers.has(element)) return;
        
        const target = parseInt(element.textContent.replace(/[^0-9]/g, ''));
        const suffix = element.textContent.replace(/[0-9]/g, '');
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
                animatedNumbers.add(element);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 16);
    }
    
    const numberObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(number => {
        numberObserver.observe(number);
    });
    
    // === SCROLL REVEAL WITH STAGGER ===
    const revealElements = document.querySelectorAll('.feature-card, .room-card, .value-card, .stat-card, .contact-card');
    
    const staggerObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        staggerObserver.observe(element);
    });
    
    // === HOVER TILT EFFECT FOR CARDS ===
    const tiltCards = document.querySelectorAll('.room-card, .feature-card');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
    
    // === SCROLL TO TOP BUTTON ===
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #6366f1, #ec4899);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) translateY(-5px)';
        this.style.boxShadow = '0 8px 30px rgba(99, 102, 241, 0.6)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
        this.style.boxShadow = '0 4px 20px rgba(99, 102, 241, 0.4)';
    });
    
    // === LOADING ANIMATION ===
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // === ENHANCED BUTTON RIPPLE EFFECT ===
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    console.log('✨ Luxury Hotels Website - Modern Design Loaded Successfully! ✨');
});

