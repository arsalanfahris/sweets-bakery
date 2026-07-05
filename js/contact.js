/* ==========================================================================
   Bin Sultan Sweets & Bakers - Form Validation & Contact Utilities
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Form Inputs
            const nameInput = document.getElementById('cf-name');
            const emailInput = document.getElementById('cf-email');
            const phoneInput = document.getElementById('cf-phone');
            const subjectInput = document.getElementById('cf-subject');
            const messageInput = document.getElementById('cf-message');
            
            let isValid = true;
            
            // Clean previous error marks
            clearFormErrors(contactForm);
            
            // Validate Name
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Full Name is required');
                isValid = false;
            }
            
            // Validate Email (must look like email, optional or required depending on user input)
            if (emailInput.value.trim() && !validateEmail(emailInput.value.trim())) {
                showError(emailInput, 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate Phone Number (Required, must fit standard Pakistani format or digits only)
            const phoneVal = phoneInput.value.trim();
            if (!phoneVal) {
                showError(phoneInput, 'Phone number is required');
                isValid = false;
            } else if (!/^[0-9+-\s]{7,15}$/.test(phoneVal)) {
                showError(phoneInput, 'Please enter a valid phone number (digits and spaces/hyphens)');
                isValid = false;
            }
            
            // Validate Message
            if (!messageInput.value.trim()) {
                showError(messageInput, 'Message content is required');
                isValid = false;
            }
            
            // If all validation checks pass, submit form (mock)
            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending message...';
                
                // Simulate server request delay
                setTimeout(() => {
                    // Show custom success modal popup
                    showSuccessModal(
                        'Thank you!',
                        `Dear <strong>${nameInput.value.trim()}</strong>, your message has been sent successfully. We will get back to you shortly.`
                    );
                    
                    // Reset Form
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Send Message';
                }, 1500);
            }
        });
    }

    // 2. Newsletter Subscription Form Handler
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput && validateEmail(emailInput.value.trim())) {
                const subBtn = form.querySelector('button');
                subBtn.disabled = true;
                subBtn.innerHTML = 'Subscribed!';
                
                showSuccessModal(
                    'Subscribed successfully!',
                    `Thank you for subscribing to Bin Sultan Sweets & Bakers newsletter. We will send you seasonal offers and discount updates at <strong>${emailInput.value.trim()}</strong>.`
                );
                
                setTimeout(() => {
                    form.reset();
                    subBtn.disabled = false;
                    subBtn.innerHTML = 'Subscribe';
                }, 2000);
            } else {
                alert('Please enter a valid email address to subscribe.');
            }
        });
    });

    // 3. Review Submission Form Handler (on reviews.html)
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        const ratingStars = reviewForm.querySelectorAll('.star-rating-select i');
        let selectedRating = 5; // Default 5 stars
        
        // Star interactive clicking
        ratingStars.forEach(star => {
            star.addEventListener('click', () => {
                const rating = parseInt(star.getAttribute('data-rating'));
                selectedRating = rating;
                
                // Highlight stars up to selected rating
                ratingStars.forEach(s => {
                    const r = parseInt(s.getAttribute('data-rating'));
                    if (r <= rating) {
                        s.className = 'fas fa-star';
                    } else {
                        s.className = 'far fa-star';
                    }
                });
            });
        });
        
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('rf-name');
            const reviewTextInput = document.getElementById('rf-text');
            
            let isValid = true;
            clearFormErrors(reviewForm);
            
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Your Name is required');
                isValid = false;
            }
            if (!reviewTextInput.value.trim()) {
                showError(reviewTextInput, 'Review text is required');
                isValid = false;
            }
            
            if (isValid) {
                const newReview = {
                    name: nameInput.value.trim(),
                    rating: selectedRating,
                    text: reviewTextInput.value.trim(),
                    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
                    avatar: 'images/customer_avatar_placeholder.png' // Mock avatar path
                };
                
                // Retrieve reviews from LocalStorage to append and persist
                let storedReviews = JSON.parse(localStorage.getItem('custom_reviews')) || [];
                storedReviews.unshift(newReview); // Add to the top of list
                localStorage.setItem('custom_reviews', JSON.stringify(storedReviews));
                
                showSuccessModal(
                    'Review Submitted!',
                    'Thank you for sharing your experience! Your review has been saved and will appear on the reviews panel.'
                );
                
                reviewForm.reset();
                
                // Reset Star Display to 5 stars
                ratingStars.forEach(s => s.className = 'fas fa-star');
                selectedRating = 5;
                
                // If a review list function is active on the page, reload reviews list
                if (typeof window.loadCustomReviews === 'function') {
                    window.loadCustomReviews();
                }
            }
        });
    }

    // Helper: Display validation error message
    function showError(inputElement, errorMessage) {
        const wrapper = inputElement.closest('.form-group') || inputElement.parentElement;
        wrapper.classList.add('error');
        
        const errorSpan = document.createElement('span');
        errorSpan.className = 'error-text';
        errorSpan.innerHTML = errorMessage;
        wrapper.appendChild(errorSpan);
    }
    
    // Helper: Clear previous errors
    function clearFormErrors(formElement) {
        const errorGroups = formElement.querySelectorAll('.form-group.error');
        errorGroups.forEach(g => g.classList.remove('error'));
        
        const errorTexts = formElement.querySelectorAll('.error-text');
        errorTexts.forEach(t => t.remove());
    }
    
    // Helper: Validate email layout
    function validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    // Helper: Dynamic Success Modal Builder
    function showSuccessModal(title, message) {
        const modal = document.createElement('div');
        modal.className = 'custom-success-modal';
        modal.innerHTML = `
            <div class="success-modal-content">
                <div class="success-icon-wrapper">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="#25D366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <h3>${title}</h3>
                <p>${message}</p>
                <button class="btn btn-primary close-success-modal-btn">Close</button>
            </div>
        `;
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // CSS rules injected for this visual popup
        const style = document.createElement('style');
        style.id = 'success-modal-styles';
        style.innerHTML = `
            .custom-success-modal {
                position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
                background-color: rgba(0, 0, 0, 0.6); display: flex; align-items: center; justify-content: center;
                z-index: 10000; backdrop-filter: blur(5px); transition: opacity 0.3s ease;
            }
            .success-modal-content {
                background-color: var(--color-card-light); padding: 40px; border-radius: var(--border-radius-lg);
                max-width: 450px; width: 90%; text-align: center; box-shadow: var(--shadow-lg);
                border: 1px solid var(--color-border-light); transform: scale(0.9); animation: scaleUpModal 0.3s forwards cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
            .success-icon-wrapper {
                margin-bottom: 20px; display: inline-flex; align-items: center; justify-content: center;
                background-color: rgba(37, 211, 102, 0.1); width: 80px; height: 80px; border-radius: 50%;
            }
            .success-modal-content h3 { font-size: 1.8rem; margin-bottom: 12px; color: var(--color-text-dark); }
            .success-modal-content p { font-size: 1rem; color: var(--color-text-muted-dark); margin-bottom: 24px; }
            @keyframes scaleUpModal { to { transform: scale(1); } }
        `;
        document.head.appendChild(style);
        
        const closeBtn = modal.querySelector('.close-success-modal-btn');
        closeBtn.addEventListener('click', () => {
            modal.remove();
            style.remove();
            document.body.style.overflow = '';
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                style.remove();
                document.body.style.overflow = '';
            }
        });
    }
});
