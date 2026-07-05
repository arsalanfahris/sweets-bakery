/* ==========================================================================
   Bin Sultan Sweets & Bakers - Core Script Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Page Preloader Fade Out
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
            }, 600); // 600ms buffer for smoother layout settling
        });
        
        // Backup fade-out in case load event takes too long due to heavy resources
        setTimeout(() => {
            if (!preloader.classList.contains('fade-out')) {
                preloader.classList.add('fade-out');
            }
        }, 3000);
    }

    // 2. Sticky Header Scroll Effect
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 30) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // 3. Scroll Progress Indicator Bar
    const progressBar = document.querySelector('.scroll-progress-bar');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolledPercentage = height > 0 ? (winScroll / height) * 100 : 0;
            progressBar.style.width = scrolledPercentage + '%';
        });
    }

    // 4. Mobile Menu Drawer Controls
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileMenuDrawer = document.querySelector('.mobile-menu-drawer');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    
    if (mobileNavToggle && mobileMenuDrawer && mobileMenuOverlay) {
        const toggleMenu = () => {
            mobileMenuDrawer.classList.toggle('active');
            mobileMenuOverlay.classList.toggle('active');
            document.body.style.overflow = mobileMenuDrawer.classList.contains('active') ? 'hidden' : '';
        };
        
        mobileNavToggle.addEventListener('click', toggleMenu);
        mobileMenuOverlay.addEventListener('click', toggleMenu);
        if (mobileMenuClose) {
            mobileMenuClose.addEventListener('click', toggleMenu);
        }
        
        // Close menu if link is clicked
        const mobileLinks = mobileMenuDrawer.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mobileMenuDrawer.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }

    // 5. Dynamic Search Overlay Controller
    const searchToggles = document.querySelectorAll('.search-toggle-btn');
    const searchOverlay = document.querySelector('.search-overlay');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.querySelector('.search-input');
    
    if (searchOverlay) {
        searchToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                searchOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
                setTimeout(() => {
                    if (searchInput) searchInput.focus();
                }, 300);
            });
        });
        
        if (searchClose) {
            searchClose.addEventListener('click', () => {
                searchOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
        
        // Close search on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
                searchOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // 6. Back to Top Button
    const backToTopBtn = document.querySelector('.back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 7. Active Page Highlight in Navbar
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});
