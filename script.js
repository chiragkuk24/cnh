// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for same-page anchor links only
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        // Check if the link is to a section on the same page
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
        // If targetElement doesn't exist, it's likely a link to another page
        // Let the default browser behavior handle it (page navigation)
    });
});

// Update active nav link based on current page
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href');
        
        // Check if this link points to the current page
        if (linkHref === currentPage ||
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
        
        // Special case for home page with hash anchors
        if (currentPage === 'index.html' && linkHref.startsWith('index.html#')) {
            link.classList.add('active');
        }
    });
}

// Update active nav link on page load
document.addEventListener('DOMContentLoaded', updateActiveNavLink);

// Update active nav link on scroll for home page sections
if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function highlightNavLinkOnScroll() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    const linkHref = link.getAttribute('href');
                    if (linkHref === `#${sectionId}` || linkHref === `index.html#${sectionId}`) {
                        link.classList.add('active');
                    } else if (linkHref.startsWith('#') || linkHref.startsWith('index.html#')) {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLinkOnScroll);
}

// Form submission handling
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email) {
            // In a real application, you would send this to a server
            alert(`Thank you for subscribing with email: ${email}. You'll receive updates soon.`);
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Appointment button WhatsApp redirection
const appointmentButtons = document.querySelectorAll('a.appointment-btn, a[href*="whatsapp"]');
appointmentButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        // If the button already has a WhatsApp href, let it work normally
        const href = this.getAttribute('href');
        if (href && href.includes('whatsapp')) {
            return; // Allow default WhatsApp link behavior
        }
        
        // Otherwise, redirect to WhatsApp
        e.preventDefault();
        const phoneNumber = '9416182871'; // Chirag Nursing Home WhatsApp number
        const message = encodeURIComponent('Hello Chirag Nursing Home, I would like to make an appointment.');
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    });
});

// Add hover effect to service cards on touch devices
if ('ontouchstart' in window) {
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('hover');
        });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('hover');
            }, 300);
        });
    });
}

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = this.querySelector('#name').value.trim();
        const email = this.querySelector('#email').value.trim();
        const subject = this.querySelector('#subject').value;
        const message = this.querySelector('#message').value.trim();
        
        if (!name || !email || !message) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // In a real application, you would send this to a server
        alert(`Thank you, ${name}! Your message has been received. We will contact you at ${email} within 24 hours.`);
        this.reset();
    });
}

// Initialize - set active link on page load
document.addEventListener('DOMContentLoaded', function() {
    updateActiveNavLink();
    highlightNavLink();
    
    // Add loading animation for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Set initial opacity for fade-in effect
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        // Force load if already cached
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
});

// Accessibility: Add keyboard navigation to service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.setAttribute('tabindex', '0');
    
    card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
    
    card.addEventListener('click', function() {
        const serviceTitle = this.querySelector('.service-title').textContent;
        console.log(`Service selected: ${serviceTitle}`);
        // In a real application, you might navigate to a detailed page
    });
});