// Hero animations on load
window.addEventListener('load', function() {
  setTimeout(function() {
    document.getElementById('heroTitle').classList.add('visible');
    document.getElementById('heroText').classList.add('visible');
    document.getElementById('valueProps').classList.add('visible');
    document.getElementById('heroBtn').classList.add('visible');
  }, 100);
});

// Back to top button functionality
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
  if (window.scrollY > 500) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
});

backToTopBtn.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      if (mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        toggleMobileMenu();
      }
    }
  });
});

// Mobile menu functionality
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

function toggleMobileMenu() {
  const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
  navLinks.classList.toggle('active');
  document.body.style.overflow = isExpanded ? 'auto' : 'hidden';
}

mobileMenuBtn.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
  if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target) && navLinks.classList.contains('active')) {
    toggleMobileMenu();
  }
});

// Gallery lightbox functionality
const lightboxModal = document.getElementById('lightboxModal');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', function() {
    const imgSrc = this.getAttribute('data-image') || this.querySelector('img').src;
    const imgAlt = this.querySelector('img').alt;
    lightboxImage.src = imgSrc;
    lightboxImage.alt = imgAlt;
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

lightboxClose.addEventListener('click', function() {
  lightboxModal.classList.remove('active');
  document.body.style.overflow = 'auto';
});

lightboxModal.addEventListener('click', function(e) {
  if (e.target === lightboxModal) {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});

// FAQ toggle functionality
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', function() {
    this.classList.toggle('active');
    const span = this.querySelector('span');
    span.textContent = span.textContent === '+' ? '−' : '+';
  });
});

// Booking form submission
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get form data
  const formData = new FormData(this);
  const data = Object.fromEntries(formData);
  
  // Here you would normally send this to a server
  console.log('Booking form submitted:', data);
  
  // Show success message
  alert('Thank you for your booking request! We will contact you shortly to confirm availability.');
  
  // Reset form
  this.reset();
  
  // Track conversion
  trackConversion('booking_form_submit');
});

// Track CTA clicks
document.querySelectorAll('.btn-primary, .btn-whatsapp, .btn-contact').forEach(btn => {
  btn.addEventListener('click', function() {
    trackConversion(this.textContent.trim());
  });
});

function trackConversion(action) {
  console.log('Conversion tracked:', action);
  // Add Google Analytics or other tracking here
  // Example: gtag('event', 'conversion', { 'event_category': 'CTA', 'event_label': action });
}

// Set minimum dates for booking form
const today = new Date().toISOString().split('T')[0];
document.getElementById('checkin').min = today;
document.getElementById('checkout').min = today;

// Update checkout min date when checkin changes
document.getElementById('checkin').addEventListener('change', function() {
  document.getElementById('checkout').min = this.value;
});

// Structured Data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Hotel",
"name": "Olive Garden Guesthouse",
"description": "Peaceful guesthouse accommodation in Bloemfontein offering comfortable rooms with secure parking, swimming pool, and all modern amenities.",
"image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
"address": {
  "@type": "PostalAddress",
  "streetAddress": "32 Isak De Villiers Street",
  "addressLocality": "Bloemfontein",
  "addressRegion": "Free State",
  "postalCode": "9330",
  "addressCountry": "ZA"
},
"priceRange": "R950",
"telephone": "+27827734417",
"email": "olive.bloem@gmail.com",
"url": "https://olivegarden.co.za",
"checkinTime": "14:00",
"checkoutTime": "10:00",
"amenities": [
  "Free WiFi",
  "Swimming pool",
  "Secure parking",
  "Air conditioning",
  "DStv",
  "Breakfast available"
],
"aggregateRating": {
  "@type": "AggregateRating",
  "ratingValue": "4.8",
  "reviewCount": "28"
},
"review": [
  {
    "@type": "Review",
    "author": "Sonja L.",
    "datePublished": "2024-01-15",
    "reviewBody": "Very clean, safe, cozy guesthouse with all the amenities. Perfect hostess and excellent service.",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": "5"
    }
  },
  {
    "@type": "Review",
    "author": "Byron H.",
    "datePublished": "2024-02-10",
    "reviewBody": "Hospitality is top notch! Very friendly and makes you feel at home.",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": "5"
    }
  }
]
}