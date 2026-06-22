/**
 * TaskFlow Landing Page Core Logic
 * ES6 Modular Structure (Production-Ready)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize current copyright year
  initCopyrightYear();

  // Initialize Light/Dark Theme Switcher
  initThemeSwitcher();

  // Initialize Mobile Hamburger Navigation Menu
  initMobileMenu();

  // Initialize Smooth Scrolling & Navigation Scrollspy
  initScrollspy();

  // Initialize Pricing Table Toggle
  initPricingToggle();

  // Initialize Contact Form Validation
  initContactFormValidation();
});

/**
 * Update the footer's copyright year dynamically
 */
function initCopyrightYear() {
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

/**
 * Handle Light/Dark theme toggles and LocalStorage persistence
 */
function initThemeSwitcher() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  if (!themeToggleBtn) return;

  // Retrieve saved preference or check device media query
  const savedTheme = localStorage.getItem('taskflow-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
  } else if (systemPrefersDark) {
    htmlElement.setAttribute('data-theme', 'dark');
  } else {
    htmlElement.setAttribute('data-theme', 'light');
  }

  // Toggle theme on click with transition class handling
  themeToggleBtn.addEventListener('click', () => {
    // Add temporary transitioning class to body for smoother transitions
    document.body.classList.add('theme-transitioning');
    
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('taskflow-theme', newTheme);

    // Remove transition helper class after animation
    setTimeout(() => {
      document.body.classList.remove('theme-transitioning');
    }, 300);
  });
}

/**
 * Mobile Hamburger Menu toggling and accessibility updates
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const siteHeader = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link, .btn-header');

  if (!menuToggle || !siteHeader) return;

  // Toggle drawer visibility
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpened = siteHeader.classList.contains('menu-open');
    toggleMenu(!isOpened);
  });

  // Helper function to toggle menu state
  function toggleMenu(open) {
    if (open) {
      siteHeader.classList.add('menu-open');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden'; // Lock background scrolling
    } else {
      siteHeader.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = ''; // Restore scrolling
    }
  }

  // Close menu when a navigation link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (siteHeader.classList.contains('menu-open')) {
        toggleMenu(false);
      }
    });
  });

  // Close menu on clicks outside
  document.addEventListener('click', (e) => {
    const isClickInside = siteHeader.contains(e.target);
    if (!isClickInside && siteHeader.classList.contains('menu-open')) {
      toggleMenu(false);
    }
  });

  // Close menu on ESC key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteHeader.classList.contains('menu-open')) {
      toggleMenu(false);
      menuToggle.focus();
    }
  });
}

/**
 * Smooth scrolling navigation anchors with active-state scrollspy mapping
 */
function initScrollspy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const headerHeight = 80; // height of site-header in CSS

  // Smooth scroll configuration
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          const targetOffset = targetSection.offsetTop - headerHeight + 5;
          window.scrollTo({
            top: targetOffset,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Active section highlighting on scroll
  function updateActiveNavLink() {
    let scrollPosition = window.scrollY + headerHeight + 20;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });

    // Special edge case: scrolled to bottom
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 10) {
      navLinks.forEach(link => link.classList.remove('active'));
      const contactLink = document.querySelector('.nav-link[href="#contact"]');
      if (contactLink) contactLink.classList.add('active');
    }
  }

  // Bind scroll handler with throttling
  let isScrolling = false;
  window.addEventListener('scroll', () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        updateActiveNavLink();
        isScrolling = false;
      });
      isScrolling = true;
    }
  });

  updateActiveNavLink(); // Run once initially
}

/**
 * Handle monthly vs. annual pricing updates
 */
function initPricingToggle() {
  const toggleBtn = document.getElementById('billing-toggle-btn');
  const labelMonthly = document.getElementById('label-monthly');
  const labelAnnually = document.getElementById('label-annually');
  
  // Pricing indicators
  const priceStarter = document.getElementById('price-starter');
  const priceProfessional = document.getElementById('price-professional');
  const priceEnterprise = document.getElementById('price-enterprise');

  if (!toggleBtn || !priceStarter || !priceProfessional || !priceEnterprise) return;

  // Plan Prices (Monthly vs. Annual equivalent per month)
  const prices = {
    monthly: { starter: 0, professional: 29, enterprise: 99 },
    annually: { starter: 0, professional: 23, enterprise: 79 }
  };

  toggleBtn.addEventListener('click', () => {
    const isAnnually = toggleBtn.getAttribute('aria-checked') === 'true';
    const nextState = !isAnnually;

    toggleBtn.setAttribute('aria-checked', nextState ? 'true' : 'false');
    
    if (nextState) {
      labelAnnually.classList.add('active');
      labelMonthly.classList.remove('active');
      
      // Animate price updates
      updatePrices(prices.annually);
    } else {
      labelMonthly.classList.add('active');
      labelAnnually.classList.remove('active');
      
      updatePrices(prices.monthly);
    }
  });

  // Smooth text count updates
  function updatePrices(planPrices) {
    animatePriceChange(priceStarter, planPrices.starter);
    animatePriceChange(priceProfessional, planPrices.professional);
    animatePriceChange(priceEnterprise, planPrices.enterprise);
  }

  function animatePriceChange(element, targetPrice) {
    element.classList.add('price-changing');
    setTimeout(() => {
      element.textContent = targetPrice;
      element.classList.remove('price-changing');
    }, 150);
  }
}

/**
 * Contact Form Validation & Submission toast notifications
 */
function initContactFormValidation() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  if (!form || !nameInput || !emailInput || !messageInput) return;

  // Real-time validation listeners
  nameInput.addEventListener('input', () => validateField(nameInput, 'Full Name is required (minimum 2 characters).', val => val.trim().length >= 2));
  emailInput.addEventListener('input', () => validateField(emailInput, 'Please enter a valid email address.', val => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val)));
  messageInput.addEventListener('input', () => validateField(messageInput, 'Message is required (minimum 10 characters).', val => val.trim().length >= 10));

  // Form submit listener
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateField(nameInput, 'Full Name is required (minimum 2 characters).', val => val.trim().length >= 2);
    const isEmailValid = validateField(emailInput, 'Please enter a valid email address.', val => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val));
    const isMessageValid = validateField(messageInput, 'Message is required (minimum 10 characters).', val => val.trim().length >= 10);

    if (isNameValid && isEmailValid && isMessageValid) {
      // Simulate form submission
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending...';

      setTimeout(() => {
        // Show success notification
        showToast('Success', 'Thank you! Your message has been sent successfully.');
        
        // Reset form
        form.reset();
        
        // Reset validation styling
        [nameInput, emailInput, messageInput].forEach(input => {
          input.classList.remove('invalid');
          input.removeAttribute('aria-invalid');
          const errorMsg = document.getElementById(`error-${input.id}`);
          if (errorMsg) errorMsg.textContent = '';
        });

        // Restore button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }, 1000);
    }
  });

  // Dynamic validator helper
  function validateField(input, errorMessage, validatorFn) {
    const errorContainer = document.getElementById(`error-${input.id}`);
    const isValid = validatorFn(input.value);

    if (!isValid) {
      input.classList.add('invalid');
      input.setAttribute('aria-invalid', 'true');
      if (errorContainer) {
        errorContainer.textContent = errorMessage;
      }
    } else {
      input.classList.remove('invalid');
      input.removeAttribute('aria-invalid');
      if (errorContainer) {
        errorContainer.textContent = '';
      }
    }

    return isValid;
  }
}

/**
 * Toast Notification system
 * Renders dynamic success boxes with auto-dismiss triggers
 */
function showToast(title, message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'alert');

  toast.innerHTML = `
    <svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
  `;

  container.appendChild(toast);

  // Auto-dismiss setup
  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}
