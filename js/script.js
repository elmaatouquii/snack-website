/* ==========================================
   SNACK OUARZAZATE - JAVASCRIPT
   Smooth scrolling, animations, and interactions
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactions
    initializeBurgerMenu();
    initializeWhatsAppButton();
    initializeOrderButtons();
    initializeMenuItemAnimations();
});

/* ==========================================
   1. Burger Menu Toggle (Mobile)
   ========================================== */

function initializeBurgerMenu() {
    const burgerBtn = document.getElementById('burger-menu');
    const navLinks = document.getElementById('nav-links');
    
    if (!burgerBtn || !navLinks) return;
    
    // Toggle menu on burger button click
    burgerBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        burgerBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            burgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.navbar')) {
            burgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
    
    // Close menu when viewport resizes to desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            burgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

/* ==========================================
   2. WhatsApp Integration
   ========================================== */

function initializeWhatsAppButton() {
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const whatsappNumber = '+212600000000';
    const businessName = 'Snack Ouarzazate';
    
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create WhatsApp message
            const message = encodeURIComponent(
                `Bonjour ${businessName}! Je voudrais passer une commande.`
            );
            
            // Open WhatsApp in new tab
            const whatsappURL = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${message}`;
            window.open(whatsappURL, '_blank');
        });
    }
}

/* ==========================================
   3. Order Button Interactions
   ========================================== */

function initializeOrderButtons() {
    const orderButtons = document.querySelectorAll('.btn-order');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get the menu item details
            const menuItem = this.closest('.menu-item');
            const itemName = menuItem.querySelector('.item-content h4').textContent;
            const itemPrice = menuItem.querySelector('.price').textContent;
            
            // Create WhatsApp message with order details
            const message = encodeURIComponent(
                `Bonjour! Je voudrais commander:\n\n${itemName}\nPrix: ${itemPrice}`
            );
            
            // Open WhatsApp with pre-filled message
            const whatsappNumber = '+212600000000';
            const whatsappURL = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${message}`;
            window.open(whatsappURL, '_blank');
        });
    });
}

/* ==========================================
   4. Menu Item Animations on Scroll
   ========================================== */

function initializeMenuItemAnimations() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    // Create Intersection Observer for scroll animations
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
    
    menuItems.forEach(item => {
        observer.observe(item);
    });
}

/* ==========================================
   5. Smooth Scroll for Navigation Links
   ========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        
        const targetElement = document.querySelector(href);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ==========================================
   6. Active Navigation Link Highlighting
   ========================================== */

window.addEventListener('scroll', function() {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-red)';
        } else {
            link.style.color = '';
        }
    });
});

/* ==========================================
   7. Scroll to Top Button (Optional Enhancement)
   ========================================== */

function addScrollToTopButton() {
    // Create button element
    const scrollBtn = document.createElement('button');
    scrollBtn.textContent = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--primary-red);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 99;
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide button on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.pointerEvents = 'auto';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.pointerEvents = 'none';
        }
    });
    
    // Scroll to top on click
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll to top button
addScrollToTopButton();

/* ==========================================
   8. Menu Item Hover Effects Enhancement
   ========================================== */

document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        // Add subtle animation on hover
        const img = this.querySelector('.item-image img');
        if (img) {
            img.style.transform = 'scale(1.15) rotate(1deg)';
        }
    });
    
    item.addEventListener('mouseleave', function() {
        // Reset animation
        const img = this.querySelector('.item-image img');
        if (img) {
            img.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

/* ==========================================
   9. Prevent Body Scroll When Menu is Open (Mobile)
   ========================================== */

const burgerBtn = document.getElementById('burger-menu');
const navLinks = document.getElementById('nav-links');

if (burgerBtn && navLinks) {
    const toggleBodyScroll = function() {
        if (navLinks.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    };
    
    burgerBtn.addEventListener('click', toggleBodyScroll);
}

/* ==========================================
   10. Form Validation (if needed in future)
   ========================================== */

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhoneNumber(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

/* ==========================================
   11. Console Welcome Message
   ========================================== */

console.log(
    '%c🍔 Bienvenue sur Snack Ouarzazate!',
    'color: #e63946; font-size: 20px; font-weight: bold;'
);
console.log(
    '%cLe goût qui fait plaisir!',
    'color: #f1fa3c; font-size: 14px; font-weight: bold; background-color: #1a1a1a; padding: 5px;'
);
