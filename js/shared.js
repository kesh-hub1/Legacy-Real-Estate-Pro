// Initialize Shared Components
function initShared(currentPage) {
  renderHeader(currentPage);
  renderFooter();
}

// Render Header
function renderHeader(currentPage) {
  const header = document.getElementById('header');
  if (!header) return;

  header.innerHTML = `
    <div class="header-nav">
      <div class="header-logo" onclick="window.location.href='index.html'">
        ⌂ Legacy Homes
      </div>
      <ul class="header-menu">
        <li ${currentPage === 'home' ? 'class="active"' : ''}>
          <a href="index.html">Home</a>
        </li>
        <li ${currentPage === 'properties' ? 'class="active"' : ''}>
          <a href="properties.html">Properties</a>
        </li>
        <li ${currentPage === 'about' ? 'class="active"' : ''}>
          <a href="about.html">About</a>
        </li>
        <li ${currentPage === 'services' ? 'class="active"' : ''}>
          <a href="services.html">Services</a>
        </li>
        <li ${currentPage === 'contact' ? 'class="active"' : ''}>
          <a href="contact.html">Contact</a>
        </li>
      </ul>
    </div>
  `;
}

// Render Footer
function renderFooter() {
  const footer = document.getElementById('footer');
  if (!footer) return;

  footer.innerHTML = `
    <div class="footer-grid">
      <div class="footer-section">
        <h3>Legacy Homes</h3>
        <p style="opacity: 0.8; font-size: 0.9rem; margin-bottom: 1rem;">
          Nigeria's premier luxury real estate agency with over 15 years of experience in helping clients find their perfect properties.
        </p>
      </div>
      <div class="footer-section">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="properties.html">Properties</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="services.html">Services</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h3>Locations</h3>
        <ul>
          <li>Lagos - Ikoyi Office</li>
          <li>Abuja - Maitama Office</li>
          <li>Port Harcourt - GRA Office</li>
          <li>Available 12+ Cities</li>
        </ul>
      </div>
      <div class="footer-section">
        <h3>Contact Info</h3>
        <ul>
          <li>📞 +234 (0) 701 000 0000</li>
          <li>📧 info@legacyhomes.ng</li>
          <li>💬 WhatsApp Support</li>
          <li>🕐 24/7 Available</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 Legacy Homes Nigeria. All rights reserved. | Privacy Policy | Terms of Service</p>
    </div>
  `;
}

// Initialize Scroll Reveal Animation
function initScrollReveal(selector) {
  const elements = document.querySelectorAll(selector);
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.animation = 'slideUp 0.6s ease forwards';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}

// Show Toast Notification
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// Initialize Google Map
function initMap(containerId, latitude, longitude, title) {
  // Create a simple map container style
  const container = document.getElementById(containerId);
  if (!container) return;

  // Since we're using Unsplash for images, we'll create a visual map-like interface
  // In production, you'd use the Google Maps API with an API key
  container.innerHTML = `
    <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-family: Arial, sans-serif;">
      <div style="text-align: center;">
        <div style="font-size: 3rem; margin-bottom: 1rem;">📍</div>
        <h3>${title}</h3>
        <p style="margin: 0.5rem 0; opacity: 0.8;">Latitude: ${latitude.toFixed(4)}</p>
        <p style="margin: 0.5rem 0; opacity: 0.8;">Longitude: ${longitude.toFixed(4)}</p>
        <p style="margin-top: 1rem; font-size: 0.9rem;">
          <a href="https://www.google.com/maps?q=${latitude},${longitude}" target="_blank" style="color: white; text-decoration: underline;">
            View on Google Maps →
          </a>
        </p>
      </div>
    </div>
  `;
}

// Handle Property Search
function handlePropertySearch() {
  const location = document.getElementById('searchLoc')?.value || '';
  const type = document.getElementById('searchType')?.value || '';
  const status = document.getElementById('searchStatus')?.value || '';
  
  const params = new URLSearchParams();
  if (location) params.set('location', location);
  if (type) params.set('type', type);
  if (status) params.set('status', status);
  
  window.location.href = 'properties.html?' + params.toString();
}

// Parse URL Parameters
function getUrlParam(param) {
  const searchParams = new URLSearchParams(window.location.search);
  return searchParams.get(param);
}

// Handle Email Form Submission
function handleEmailSubmit(e) {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('contactName')?.value,
    email: document.getElementById('contactEmail')?.value,
    phone: document.getElementById('contactPhone')?.value,
    message: document.getElementById('contactMessage')?.value,
    subject: document.getElementById('contactSubject')?.value
  };

  // Validation
  if (!formData.name || !formData.email || !formData.message) {
    showToast('❌ Please fill in all required fields');
    return;
  }

  // Email validation
  if (!formData.email.includes('@')) {
    showToast('❌ Please enter a valid email');
    return;
  }

  // In production, this would send to a backend service
  // For now, we'll show a success message
  console.log('Form Data:', formData);
  
  // Create mailto link as alternative
  const mailtoLink = `mailto:info@legacyhomes.ng?subject=${encodeURIComponent(formData.subject || 'Property Inquiry')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`)}`;
  window.location.href = mailtoLink;
  
  showToast('✅ Message sent! We\'ll contact you shortly.');
  e.target.reset();
}

// Format Numbers with Commas
function formatNumber(num) {
  return num.toLocaleString('en-NG');
}

// Create Property Card HTML
function createPropertyCard(property) {
  return `
    <div class="property-card reveal">
      <div class="property-image" style="background-image:url('${property.image}')">
        <span class="property-badge">${property.status}</span>
        <span class="property-price">${formatNaira(property.price)}</span>
      </div>
      <div class="property-info">
        <h3>${property.title}</h3>
        <p class="property-location">📍 ${property.location}</p>
        <div class="property-details">
          <span>🛏 ${property.beds} Beds</span>
          <span>🚿 ${property.baths} Baths</span>
          <span>📐 ${property.sqft.toLocaleString()} sqft</span>
        </div>
        <a href="property-detail.html?id=${property.id}" class="property-btn">View Details</a>
      </div>
    </div>
  `;
}

// Filter properties
function filterProperties(filters) {
  return PROPERTIES.filter(p => {
    if (filters.location && p.location !== filters.location) return false;
    if (filters.type && p.type !== filters.type) return false;
    if (filters.status && p.status !== filters.status) return false;
    if (filters.minPrice && p.price < filters.minPrice) return false;
    if (filters.maxPrice && p.price > filters.maxPrice) return false;
    return true;
  });
}

// Get unique property types
function getUniqueTypes() {
  return [...new Set(PROPERTIES.map(p => p.type))];
}

// Export functions for use in HTML
window.initShared = initShared;
window.initScrollReveal = initScrollReveal;
window.showToast = showToast;
window.initMap = initMap;
window.handlePropertySearch = handlePropertySearch;
window.getUrlParam = getUrlParam;
window.handleEmailSubmit = handleEmailSubmit;
window.formatNumber = formatNumber;
window.createPropertyCard = createPropertyCard;
window.scrollToElement = scrollToElement;
window.formatNaira = formatNaira;
window.getPropertyById = getPropertyById;
window.filterProperties = filterProperties;
window.getUniqueLocations = getUniqueLocations;
window.getUniqueTypes = getUniqueTypes;
