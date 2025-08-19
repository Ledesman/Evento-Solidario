// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Adjust for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Initialize MercadoPago (you'll need to replace 'YOUR_PUBLIC_KEY' with your actual MercadoPago public key)
// Note: This is just a placeholder. In a real implementation, you would need to:
// 1. Get your public key from MercadoPago
// 2. Set up a server to create preferences
// 3. Handle the payment response

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Counter animation for statistics
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(statNumber => {
            const target = parseInt(statNumber.getAttribute('data-count'));
            const duration = 2000; // Animation duration in milliseconds
            const step = Math.ceil(target / (duration / 16)); // 60fps
            let current = 0;
            
            const updateCount = () => {
                current += step;
                if (current < target) {
                    statNumber.textContent = current.toLocaleString();
                    requestAnimationFrame(updateCount);
                } else {
                    statNumber.textContent = target.toLocaleString();
                }
            };
            
            // Start counter when element is in viewport
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    updateCount();
                    observer.unobserve(statNumber);
                }
            }, { threshold: 0.5 });
            
            observer.observe(statNumber);
        });
    }

    // Initialize counter animation
    animateStats();
    
    // Re-run counter animation when resizing (in case of layout shifts)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(animateStats, 250);
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Initialize the event slider
    // Initialize the event slider
    $('.event-slider').slick({
        dots: true,
        infinite: true,
        speed: 500,
        fade: true,
        cssEase: 'linear',
        autoplay: true,
        autoplaySpeed: 4000,
        pauseOnHover: true,
        prevArrow: '<button type="button" class="slick-prev"><i class="fas fa-chevron-left"></i></button>',
        nextArrow: '<button type="button" class="slick-next"><i class="fas fa-chevron-right"></i></button>',
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    arrows: true,
                    dots: true
                }
            }
        ]
    });
    
    // Function to get random images for the slider (optional)
    function updateRandomImages() {
        $('.event-slider .slide img').each(function() {
            const randomNum = Math.floor(Math.random() * 1000);
            $(this).attr('src', `https://source.unsplash.com/random/800x500/?charity,event,${randomNum}`);
        });
    }
    
    // Uncomment the line below to get new random images on page load
    // updateRandomImages();
    // Add active class to current navigation item
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // Initialize MercadoPago button (example implementation)
    // This is a placeholder - you'll need to implement the actual integration
    const initializeMercadoPago = () => {
        // In a real implementation, you would:
        // 1. Fetch the preference ID from your server
        // 2. Initialize the checkout with your public key
        // 3. Handle the payment response
        
        // Example (commented out for safety):
        /*
        const mp = new MercadoPago('YOUR_PUBLIC_KEY');
        
        // In a real app, you would fetch this from your server
        const preference = {
            items: [
                {
                    title: 'Donación',
                    quantity: 1,
                    currency_id: 'ARS',  // or your currency
                    unit_price: 1000.00  // amount in your currency
                }
            ]
        };

        mp.checkout({
            preference: preference,
            autoOpen: true
        });
        */
        
        // For now, we'll just show a message
        const mpButton = document.getElementById('mercadopago-button');
        if (mpButton) {
            mpButton.innerHTML = `
                <p style="margin: 0;">Botón de donación con MercadoPago</p>
                <small style="display: block; margin-top: 10px; font-size: 0.8em;">
                    (Integración de MercadoPago se configurará en producción)
                </small>
            `;
        }
    };

    // Call the initialization function
    initializeMercadoPago();
});

// Simple form submission handler (for demo purposes)
document.addEventListener('submit', function(e) {
    if (e.target.matches('form')) {
        e.preventDefault();
        alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
        e.target.reset();
    }
});
