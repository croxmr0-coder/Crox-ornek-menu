// QR Menu - CroxST
// Interactive functionality

document.addEventListener('DOMContentLoaded', function() {
    // Category Navigation
    const navItems = document.querySelectorAll('.nav-item');
    const menuCategories = document.querySelectorAll('.menu-category');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Filter categories
            filterCategories(category);
        });
    });
    
    function filterCategories(category) {
        menuCategories.forEach(cat => {
            if (category === 'all') {
                cat.classList.remove('hidden');
                setTimeout(() => {
                    cat.style.opacity = '1';
                }, 10);
            } else {
                if (cat.id === category) {
                    cat.classList.remove('hidden');
                    setTimeout(() => {
                        cat.style.opacity = '1';
                    }, 10);
                } else {
                    cat.style.opacity = '0';
                    setTimeout(() => {
                        cat.classList.add('hidden');
                    }, 300);
                }
            }
        });
    }
    
    // Smooth scroll for scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const categoryNav = document.getElementById('categoryNav');
            if (categoryNav) {
                categoryNav.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
    
    // WhatsApp button click tracking (optional)
    const whatsappBtn = document.querySelector('.whatsapp-float');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            // You can add analytics tracking here
            console.log('WhatsApp button clicked');
        });
    }
    
    // Add parallax effect to hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = hero.querySelector('::before');
            if (parallax) {
                hero.style.setProperty('--parallax-offset', `${scrolled * 0.5}px`);
            }
        });
    }
    
    // Highlight active category on scroll
    const categoryNav = document.getElementById('categoryNav');
    if (categoryNav) {
        window.addEventListener('scroll', function() {
            let current = '';
            
            menuCategories.forEach(category => {
                const categoryTop = category.offsetTop;
                const categoryHeight = category.clientHeight;
                if (window.pageYOffset >= categoryTop - 200) {
                    current = category.getAttribute('id');
                }
            });
            
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('data-category') === current) {
                    item.classList.add('active');
                }
            });
        });
    }
});

// Lazy loading for images and placeholder handling
document.addEventListener('DOMContentLoaded', function() {
    const menuImages = document.querySelectorAll('.menu-item-image img');
    
    menuImages.forEach(img => {
        const container = img.parentElement;
        const altText = img.alt || 'Ürün';
        
        // Create placeholder
        const placeholder = document.createElement('div');
        placeholder.className = 'image-placeholder';
        placeholder.innerHTML = `<i class="fas fa-utensils"></i><span>${altText}</span>`;
        placeholder.style.display = 'none';
        container.appendChild(placeholder);
        
        // Handle image load error
        img.onerror = function() {
            img.style.display = 'none';
            placeholder.style.display = 'flex';
        };
        
        // Check if image loads successfully
        if (img.complete) {
            if (img.naturalWidth === 0) {
                img.onerror();
            }
        }
    });
});

// Logo display - if logo.png exists show it, otherwise show text
document.addEventListener('DOMContentLoaded', function() {
    const logoPreview = document.getElementById('logoPreview');
    const logoText = document.getElementById('logoText');
    
    if (logoPreview) {
        logoPreview.onload = function() {
            // Logo loaded successfully, hide text
            if (logoText) logoText.style.display = 'none';
        };
        
        logoPreview.onerror = function() {
            // Logo failed to load, show text
            logoPreview.style.display = 'none';
            if (logoText) logoText.style.display = 'block';
        };
    }
});
