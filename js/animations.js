/* ==========================================================================
   Bin Sultan Sweets & Bakers - Scroll Reveal & Counters Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. IntersectionObserver for Scroll Reveal Effects
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealOptions = {
            root: null,          // Use the viewport
            rootMargin: '0px',
            threshold: 0.15      // Element is 15% visible
        };
        
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Stop tracking once animated
                }
            });
        }, revealOptions);
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers: show elements immediately
        revealElements.forEach(element => {
            element.classList.add('revealed');
        });
    }

    // 2. Animated Counters (Stats counters on Homepage)
    const counterElements = document.querySelectorAll('.counter-number');
    
    if (counterElements.length > 0) {
        const animateCounters = () => {
            counterElements.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // Counter runtime duration: 2 seconds
                const startTime = performance.now();
                const startValue = 0;
                
                const updateCounter = (currentTime) => {
                    const elapsedTime = currentTime - startTime;
                    if (elapsedTime >= duration) {
                        counter.innerText = target + (counter.getAttribute('data-suffix') || '');
                    } else {
                        const progress = elapsedTime / duration;
                        // EaseOutQuad function for smoother deceleration
                        const easedProgress = progress * (2 - progress);
                        const currentValue = Math.floor(startValue + (target - startValue) * easedProgress);
                        counter.innerText = currentValue + (counter.getAttribute('data-suffix') || '');
                        requestAnimationFrame(updateCounter);
                    }
                };
                
                requestAnimationFrame(updateCounter);
            });
        };
        
        // Counter trigger conditions: only run when visible in viewport
        if ('IntersectionObserver' in window) {
            const statsSection = document.querySelector('.stats-section');
            const statsObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounters();
                        observer.unobserve(entry.target); // Run count once
                    }
                });
            }, { threshold: 0.3 });
            
            if (statsSection) {
                statsObserver.observe(statsSection);
            } else {
                // If container is not index.html, run counters on element check directly
                counterElements.forEach(el => statsObserver.observe(el));
            }
        } else {
            // Fallback: run immediately
            animateCounters();
        }
    }
});
