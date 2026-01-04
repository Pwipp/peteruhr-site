// main.js - Modern ES6+ site behavior

document.addEventListener('DOMContentLoaded', () => {
  setFooterYear();
});

/**
 * Set the current year in the footer
 */
function setFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * Add smooth scroll behavior to navigation links
 */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/**
 * Add keyboard navigation for better accessibility
 */
function setupKeyboardNavigation() {
  const projectLinks = document.querySelectorAll('.project-link');
  
  projectLinks.forEach((link, index) => {
    link.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' && index < projectLinks.length - 1) {
        event.preventDefault();
        projectLinks[index + 1].focus();
      } else if (event.key === 'ArrowUp' && index > 0) {
        event.preventDefault();
        projectLinks[index - 1].focus();
      }
    });
  });
}

// Initialize enhancements when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setupSmoothScroll();
    setupKeyboardNavigation();
  });
} else {
  setupSmoothScroll();
  setupKeyboardNavigation();
}
