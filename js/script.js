/**
 * ============================================================================
 * INTERACTIVE SCRIPTS FOR EPORTFOLIO
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  initNavbar();
  initTheme();
  initTypingEffect();
  initScrollReveal();
  initProjectFilters();
  initTimelineTabs();
  initContactForm();
});

/**
 * NAVBAR FUNCTIONALITY
 * Handles background transitions, mobile drawer menu, and active links indicator
 */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinksContainer = document.getElementById('navLinks');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  // Change navbar appearance on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Update active nav link based on scroll position
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });

    // Show/hide scroll-to-top button
    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
      if (window.scrollY > 500) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    }
  });

  // Mobile navigation drawer toggle
  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinksContainer.classList.toggle('active');
      
      // Animate the hamburger button
      const spans = menuToggle.querySelectorAll('span');
      spans[0].style.transform = navLinksContainer.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
      spans[1].style.opacity = navLinksContainer.classList.contains('active') ? '0' : '1';
      spans[2].style.transform = navLinksContainer.classList.contains('active') ? 'rotate(-45deg) translate(5px, -6px)' : 'none';
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navLinksContainer.classList.contains('active') && !navLinksContainer.contains(e.target) && e.target !== menuToggle) {
        navLinksContainer.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
  }

  // Scroll to top button functionality
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/**
 * THEME SYSTEM
 * Manages Dark Mode and Light Mode states & persistence
 */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggle');
  
  if (!themeToggleBtn) return;

  // Retrieve saved theme or evaluate system preference
  const savedTheme = localStorage.getItem('theme');
  const userPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  const initialTheme = savedTheme || (userPrefersLight ? 'light' : 'dark');
  document.documentElement.setAttribute('data-theme', initialTheme);

  // Bind click toggle action
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

/**
 * DYNAMIC TYPING EFFECT
 * Rotates text subtitles under the hero heading
 */
function initTypingEffect() {
  const typedTextEl = document.querySelector('.typed-text');
  if (!typedTextEl) return;

  const roles = JSON.parse(typedTextEl.getAttribute('data-roles') || '[]');
  if (roles.length === 0) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let delay = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      delay = 50; // Deletes faster
    } else {
      typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      delay = 120; // Types at standard pace
    }

    // Finished typing a word
    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      delay = 2000; // Pause at full word
    } 
    // Finished deleting a word
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 500; // Pause before typing next word
    }

    setTimeout(type, delay);
  }

  // Start the typing loop
  setTimeout(type, 1000);
}

/**
 * SCROLL REVEAL OBSERVER
 * Displays content elements smoothly as they enter the screen viewport
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const skillBars = document.querySelectorAll('.skill-bar-inner');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Special observer for skill bar progress values
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = `${progress}%`;
          });
          skillsObserver.disconnect(); // Only animate skill bars once
        }
      });
    }, { threshold: 0.2 });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      skillsObserver.observe(skillsSection);
    }
  } else {
    // Fallback if IntersectionObserver is unsupported
    revealElements.forEach(el => el.classList.add('active'));
    skillBars.forEach(bar => {
      bar.style.width = `${bar.getAttribute('data-progress')}%`;
    });
  }
}

/**
 * PROJECT GRID FILTERING
 * Filters project lists using dynamic categories
 */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Manage active state of filter buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px) scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300); // Matches fade transition
        }
      });
    });
  });
}

/**
 * TIMELINE TABS SELECTOR
 * Alternates display screens between professional experience and academic education
 */
function initTimelineTabs() {
  const tabBtns = document.querySelectorAll('.timeline-tab-btn');
  const timelinePanes = document.querySelectorAll('.timeline-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPaneId = btn.getAttribute('data-tab');

      // Update button highlights
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update active list display
      timelinePanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.getAttribute('id') === targetPaneId) {
          pane.classList.add('active');
        }
      });
    });
  });
}

/**
 * CONTACT FORM CLIENT-SIDE VALIDATION
 * Validates inputs, handles submissions and alerts status dialogs
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    
    let isValid = true;
    const nameGroup = document.getElementById('nameGroup');
    const emailGroup = document.getElementById('emailGroup');
    const messageGroup = document.getElementById('messageGroup');

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    // Simple Name Check
    if (nameInput.value.trim() === '') {
      nameGroup.classList.add('invalid');
      isValid = false;
    } else {
      nameGroup.classList.remove('invalid');
    }

    // Simple Email Regex Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailGroup.classList.add('invalid');
      isValid = false;
    } else {
      emailGroup.classList.remove('invalid');
    }

    // Simple Message Check
    if (messageInput.value.trim() === '') {
      messageGroup.classList.add('invalid');
      isValid = false;
    } else {
      messageGroup.classList.remove('invalid');
    }

    if (!isValid) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Please fill out all fields correctly.';
      return;
    }

    // Simulate sending message
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending...';

    setTimeout(() => {
      // Success State
      formStatus.className = 'form-status success';
      formStatus.textContent = 'Thank you! Your message has been sent successfully.';
      
      // Reset inputs
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;

      // Hide status message after 5 seconds
      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 5000);
    }, 1500);
  });

  // Dynamic input triggers to clear visual invalid flags
  const formControls = form.querySelectorAll('.form-control');
  formControls.forEach(control => {
    control.addEventListener('input', () => {
      const group = control.closest('.form-group');
      if (group.classList.contains('invalid')) {
        group.classList.remove('invalid');
      }
    });
  });
}
