// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // FAQ Accordion Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add scroll effect to header
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Add animation on scroll for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.benefit-card, .step, .testimonial-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Button click handlers
    const enrollButtons = document.querySelectorAll('.btn-primary');
    const previewButtons = document.querySelectorAll('.btn-secondary');
    
    function addButtonClickHandler(buttons, modalFunction) {
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Add click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                // Show modal
                modalFunction();
            });
        });
    }
    
    addButtonClickHandler(enrollButtons, showEnrollmentModal);
    addButtonClickHandler(previewButtons, showPreviewModal);
    
    // Enrollment Modal Function
    function showEnrollmentModal() {
        const modal = document.createElement('div');
        modal.className = 'enrollment-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>🎉 Ready to Build Confidence?</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <p>You're about to give your child the gift of confidence! Here's what happens next:</p>
                        <ul>
                            <li>✅ Instant access to all course materials</li>
                            <li>✅ 4 hours of interactive content</li>
                            <li>✅ Lifetime access to updates</li>
                            <li>✅ 30-day money-back guarantee</li>
                        </ul>
                        <div class="modal-price">
                            <span class="original-price">$49</span>
                            <span class="current-price">$29</span>
                            <span class="discount">40% OFF</span>
                        </div>
                        <button class="btn btn-primary btn-large modal-enroll">
                            <i class="fas fa-rocket"></i>
                            Complete Enrollment
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal styles
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            .enrollment-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(5px);
            }
            
            .modal-content {
                background: white;
                border-radius: 20px;
                padding: 2rem;
                max-width: 500px;
                width: 90%;
                position: relative;
                animation: modalSlideIn 0.3s ease;
            }
            
            @keyframes modalSlideIn {
                from {
                    opacity: 0;
                    transform: translateY(-50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1.5rem;
            }
            
            .modal-header h3 {
                color: var(--dark-gray);
                margin: 0;
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: var(--gray);
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-body ul {
                list-style: none;
                margin: 1.5rem 0;
            }
            
            .modal-body li {
                margin-bottom: 0.75rem;
                color: var(--gray);
            }
            
            .modal-price {
                text-align: center;
                margin: 2rem 0;
                padding: 1.5rem;
                background: var(--pastel-blue);
                border-radius: 12px;
            }
            
            .original-price {
                text-decoration: line-through;
                color: var(--gray);
                font-size: 1.2rem;
                margin-right: 1rem;
            }
            
            .current-price {
                font-size: 2rem;
                font-weight: 700;
                color: var(--primary-orange);
            }
            
            .discount {
                background: var(--primary-orange);
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 20px;
                font-size: 0.9rem;
                font-weight: 600;
                margin-left: 1rem;
            }
            
            .modal-enroll {
                width: 100%;
                justify-content: center;
            }
        `;
        
        document.head.appendChild(modalStyles);
        document.body.appendChild(modal);
        
        // Close modal functionality
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                modal.remove();
            }
        });
        
        // Enroll button in modal
        const enrollBtn = modal.querySelector('.modal-enroll');
        enrollBtn.addEventListener('click', () => {
            alert('🎉 Thank you for enrolling! You will receive an email with course access details shortly.');
            modal.remove();
        });
    }
    
    // Preview Modal Function
    function showPreviewModal() {
        const modal = document.createElement('div');
        modal.className = 'preview-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>📹 Course Preview</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="video-placeholder">
                            <i class="fas fa-play-circle"></i>
                            <p>Sample Lesson: "Building Self-Confidence"</p>
                        </div>
                        <p style="text-align: center; margin-top: 1rem; color: var(--gray);">
                            Watch a 3-minute preview of our confidence-building techniques
                        </p>
                    </div>
                </div>
            </div>
        `;
        
        // Add preview modal styles
        const previewStyles = document.createElement('style');
        previewStyles.textContent = `
            .preview-modal .modal-content {
                max-width: 600px;
            }
            
            .video-placeholder {
                background: var(--pastel-blue);
                border-radius: 12px;
                padding: 3rem;
                text-align: center;
                margin: 1rem 0;
            }
            
            .video-placeholder i {
                font-size: 4rem;
                color: var(--primary-blue);
                margin-bottom: 1rem;
            }
            
            .video-placeholder p {
                font-weight: 600;
                color: var(--dark-gray);
                margin: 0;
            }
        `;
        
        document.head.appendChild(previewStyles);
        document.body.appendChild(modal);
        
        // Close functionality
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                modal.remove();
            }
        });
    }
    
    // Add some fun interactive elements
    const confidenceBubbles = document.querySelectorAll('.confidence-bubbles span');
    
    confidenceBubbles.forEach(bubble => {
        bubble.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        bubble.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-illustration');
        
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
    
    console.log('🎉 Scoreazy Landing Page loaded successfully!');
    console.log('✨ Confidence Building for Grades 3-5');
    console.log('🚀 Ready to transform young minds!');
}); 