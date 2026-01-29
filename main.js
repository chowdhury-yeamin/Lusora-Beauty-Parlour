// Main JavaScript for Lusora Beauty Website
document.addEventListener('DOMContentLoaded', function () {
  // Initialize all interactive elements
  initializeServiceCards();
  initializeContactForm();
  initializeSocialLinks();
});

// Function to handle service card clicks
function initializeServiceCards() {
  const serviceCards = document.querySelectorAll('.treatment-card');
  
  serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-10px)';
      this.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '';
    });
  });
}

// Function to handle contact form (if needed)
function initializeContactForm() {
  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Thank you for contacting us! We will get back to you soon.');
      this.reset();
    });
  }
}

// Function to handle social link opens
function initializeSocialLinks() {
  const socialLinks = document.querySelectorAll('[aria-label*="Instagram"], [aria-label*="Facebook"], [aria-label*="WhatsApp"]');
  
  socialLinks.forEach(link => {
    link.style.cursor = 'pointer';
    link.addEventListener('click', function (e) {
      if (this.href === '#') {
        e.preventDefault();
        console.log('Social link clicked');
      }
    });
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || href === '') {
      return;
    }
    
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add feedback when buttons are clicked
document.querySelectorAll('.btn, button:not([class*="overlay"])').forEach(btn => {
  btn.addEventListener('click', function () {
    // Add a visual feedback
    this.style.transform = 'scale(0.98)';
    setTimeout(() => {
      this.style.transform = '';
    }, 150);
  });
});

// Utility function to book appointment (can be called from various buttons)
function bookAppointment() {
  window.location.href = 'booking.html';
}

// Utility function to view services
function viewServices() {
  window.location.href = 'services.html';
}

// Utility function to view gallery
function viewGallery() {
  window.location.href = 'gallery.html';
}

// Utility function to view about page
function viewAbout() {
  window.location.href = 'about.html';
}

// Export functions for global use
window.bookAppointment = bookAppointment;
window.viewServices = viewServices;
window.viewGallery = viewGallery;
window.viewAbout = viewAbout;
