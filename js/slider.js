/* ==========================================================================
   Bin Sultan Sweets & Bakers - Customer Reviews Slider Carousel
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.querySelector('.reviews-slider-container');
    const track = document.querySelector('.reviews-slider-track');
    const prevBtn = document.querySelector('.slider-control-btn.prev');
    const nextBtn = document.querySelector('.slider-control-btn.next');
    const dotContainer = document.querySelector('.slider-dots');
    
    if (!sliderContainer || !track) return;
    
    let slides = Array.from(track.children);
    if (slides.length === 0) return;
    
    let currentIndex = 0;
    let autoSlideInterval;
    const slideIntervalTime = 5000; // Slide transition duration: 5 seconds
    
    // Create pagination dots dynamically based on number of reviews
    dotContainer.innerHTML = '';
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('slider-dot');
        if (index === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dotContainer.appendChild(dot);
    });
    
    const dots = Array.from(dotContainer.children);
    
    // Update slides visibility and position
    function updateSlider() {
        // Slide position transition
        const size = slides[0].getBoundingClientRect().width;
        track.style.transform = `translateX(-${currentIndex * size}px)`;
        
        // Update dots state
        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[currentIndex]) {
            dots[currentIndex].classList.add('active');
        }
    }
    
    // Resize handler to recalculate slide sizes on window change
    window.addEventListener('resize', () => {
        updateSlider();
    });
    
    // Next Slide
    function nextSlide() {
        if (currentIndex < slides.length - 1) {
            currentIndex++;
        } else {
            currentIndex = 0; // Wrap around to start
        }
        updateSlider();
    }
    
    // Previous Slide
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = slides.length - 1; // Wrap around to end
        }
        updateSlider();
    }
    
    // Event Listeners for Controls
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
            resetAutoSlide();
        });
    });
    
    // Auto Slide Loop
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, slideIntervalTime);
    }
    
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }
    
    // Touch Swipe Gesture Events
    let startX = 0;
    let endX = 0;
    
    sliderContainer.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        clearInterval(autoSlideInterval);
    });
    
    sliderContainer.addEventListener('touchmove', (e) => {
        endX = e.touches[0].clientX;
    });
    
    sliderContainer.addEventListener('touchend', () => {
        const diffX = startX - endX;
        if (diffX > 50) {
            // Swiped left, show next
            nextSlide();
        } else if (diffX < -50) {
            // Swiped right, show prev
            prevSlide();
        }
        startAutoSlide();
    });
    
    // Start slider operations
    updateSlider();
    startAutoSlide();
});
