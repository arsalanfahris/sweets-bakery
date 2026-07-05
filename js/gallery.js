/* ==========================================================================
   Bin Sultan Sweets & Bakers - Interactive Gallery & Lightbox
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Gallery Grid Category Filter
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterBtns.length > 0 && galleryItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Active Button State
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filterValue = btn.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                        // Add fade scale transition
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // 2. Lightbox Modal Controller
    const galleryLinks = document.querySelectorAll('.gallery-lightbox-trigger');
    
    // Create Lightbox DOM elements dynamically if triggers exist
    if (galleryLinks.length > 0) {
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox-modal';
        lightbox.className = 'lightbox-modal';
        lightbox.innerHTML = `
            <span class="lightbox-close">&times;</span>
            <button class="lightbox-nav-btn prev-btn" aria-label="Previous image">&#10094;</button>
            <button class="lightbox-nav-btn next-btn" aria-label="Next image">&#10095;</button>
            <div class="lightbox-content-wrapper">
                <img class="lightbox-image" src="" alt="Gallery Preview">
                <div class="lightbox-caption"></div>
            </div>
        `;
        document.body.appendChild(lightbox);
        
        const lightboxImg = lightbox.querySelector('.lightbox-image');
        const lightboxCaption = lightbox.querySelector('.lightbox-caption');
        const closeBtn = lightbox.querySelector('.lightbox-close');
        const prevBtn = lightbox.querySelector('.prev-btn');
        const nextBtn = lightbox.querySelector('.next-btn');
        
        let activeIndex = 0;
        let visibleTriggers = [];
        
        // Open Lightbox
        const openLightbox = (index) => {
            // Recalculate list of currently visible images based on active gallery category filter
            visibleTriggers = Array.from(galleryLinks).filter(link => {
                const parent = link.closest('.gallery-item');
                return !parent || parent.style.display !== 'none';
            });
            
            activeIndex = visibleTriggers.indexOf(visibleTriggers.find(link => link === galleryLinks[index]));
            if (activeIndex === -1) activeIndex = 0;
            
            updateLightboxContent();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        };
        
        // Update Lightbox image/caption
        const updateLightboxContent = () => {
            if (visibleTriggers.length === 0 || !visibleTriggers[activeIndex]) return;
            const targetLink = visibleTriggers[activeIndex];
            const imgSrc = targetLink.getAttribute('href') || targetLink.querySelector('img').src;
            const title = targetLink.getAttribute('data-title') || 'Bin Sultan Sweets & Bakers';
            const desc = targetLink.getAttribute('data-desc') || 'Premium taste & fresh ingredients';
            
            lightboxImg.src = imgSrc;
            lightboxCaption.innerHTML = `<h4>${title}</h4><p>${desc}</p>`;
            
            // Hide navigation arrows if only 1 image is in the active list
            if (visibleTriggers.length <= 1) {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'none';
            } else {
                prevBtn.style.display = 'block';
                nextBtn.style.display = 'block';
            }
        };
        
        // Navigation methods
        const showNext = () => {
            activeIndex = (activeIndex + 1) % visibleTriggers.length;
            updateLightboxContent();
        };
        
        const showPrev = () => {
            activeIndex = (activeIndex - 1 + visibleTriggers.length) % visibleTriggers.length;
            updateLightboxContent();
        };
        
        // Event Listeners for Triggers
        galleryLinks.forEach((link, idx) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                openLightbox(idx);
            });
        });
        
        // Close Actions
        closeBtn.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content-wrapper')) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Navigation Buttons click
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showNext();
        });
        
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showPrev();
        });
        
        // Keyboard Navigation (Esc, Left arrow, Right arrow)
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            } else if (e.key === 'ArrowRight' && visibleTriggers.length > 1) {
                showNext();
            } else if (e.key === 'ArrowLeft' && visibleTriggers.length > 1) {
                showPrev();
            }
        });
    }
});
