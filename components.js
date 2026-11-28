/* ============================================================
   CineVerse — Shared Components & Utilities
   Cinema Theatre & Multiplex Website
   ============================================================ */

/* ----------------------------------------------------------
   LOGO SVG
   ---------------------------------------------------------- */
function getLogoSVG(gradId = 'logoBg') {
  return `<svg width="38" height="38" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#7C3AED"/><stop offset="100%" stop-color="#5B21B6"/></linearGradient></defs>
  <rect width="100" height="100" rx="18" fill="url(#${gradId})"/>
  <circle cx="50" cy="50" r="28" fill="none" stroke="white" stroke-width="3.5"/>
  <circle cx="50" cy="50" r="8" fill="white"/>
  <circle cx="50" cy="26" r="5" fill="none" stroke="white" stroke-width="2.5"/>
  <circle cx="50" cy="74" r="5" fill="none" stroke="white" stroke-width="2.5"/>
  <circle cx="26" cy="50" r="5" fill="none" stroke="white" stroke-width="2.5"/>
  <circle cx="74" cy="50" r="5" fill="none" stroke="white" stroke-width="2.5"/>
  <circle cx="33" cy="33" r="4" fill="none" stroke="white" stroke-width="2"/>
  <circle cx="67" cy="33" r="4" fill="none" stroke="white" stroke-width="2"/>
  <circle cx="33" cy="67" r="4" fill="none" stroke="white" stroke-width="2"/>
  <circle cx="67" cy="67" r="4" fill="none" stroke="white" stroke-width="2"/>
</svg>`;
}
const LOGO_SVG = getLogoSVG('logoBg');

/* ----------------------------------------------------------
   SOCIAL AUTH SVGs
   ---------------------------------------------------------- */
const GOOGLE_SVG = `<svg width="20" height="20" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
  <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
  <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
  <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
</svg>`;

const APPLE_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
</svg>`;

const FACEBOOK_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/>
</svg>`;

/* ----------------------------------------------------------
   NAV LINKS
   ---------------------------------------------------------- */
const NAV_LINKS = [
  { text: 'Home', href: 'index.html' },
  { text: 'Home 2', href: 'home2.html' },
  { text: 'About', href: 'about.html' },
  { text: 'Showtimes', href: 'showtimes.html' },
  { text: 'Coming Soon', href: 'coming-soon-movies.html' },
  { text: 'Contact', href: 'contact.html' }
];

/* ----------------------------------------------------------
   FOOTER LINKS
   ---------------------------------------------------------- */
const FOOTER_QUICK_LINKS = [
  { text: 'Home', href: 'index.html' },
  { text: 'About Us', href: 'about.html' },
  { text: 'Showtimes', href: 'showtimes.html' },
  { text: 'Coming Soon', href: 'coming-soon-movies.html' },
  { text: 'Contact', href: 'contact.html' }
];

const FOOTER_RESOURCES = [
  { text: 'Dashboard', href: 'dashboard.html' },
  { text: 'Coming Soon', href: 'coming-soon.html' },
  { text: '404 Page', href: '404.html' },
  { text: 'Sign In', href: 'login.html' },
  { text: 'Sign Up', href: 'signup.html' }
];

const SOCIAL_LINKS = [
  { icon: 'fa-brands fa-facebook-f', href: '#', label: 'Facebook' },
  { icon: 'fa-brands fa-instagram', href: '#', label: 'Instagram' },
  { icon: 'fa-brands fa-x-twitter', href: '#', label: 'Twitter / X' },
  { icon: 'fa-brands fa-youtube', href: '#', label: 'YouTube' }
];

/* ----------------------------------------------------------
   UTILITY — get current page filename
   ---------------------------------------------------------- */
function getCurrentPage() {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  return page;
}

/* ==========================================================
   DARK MODE
   ========================================================== */
function initDarkMode() {
  const stored = localStorage.getItem('cv-dark');
  if (stored === 'true') {
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark');
  }
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle('dark');
  document.body.classList.toggle('dark', isDark);
  localStorage.setItem('cv-dark', isDark);
  updateDarkToggleIcon();
}

function updateDarkToggleIcon() {
  const isDark = document.documentElement.classList.contains('dark');
  document.querySelectorAll('.dark-toggle-icon').forEach(el => {
    el.className = isDark
      ? 'fa-solid fa-sun dark-toggle-icon'
      : 'fa-solid fa-moon dark-toggle-icon';
  });
}

/* ==========================================================
   RTL MODE
   ========================================================== */
function initRTL() {
  const stored = localStorage.getItem('cv-rtl');
  if (stored === 'true') {
    document.documentElement.setAttribute('dir', 'rtl');
  }
}

function toggleRTL() {
  const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
  if (isRTL) {
    document.documentElement.removeAttribute('dir');
  } else {
    document.documentElement.setAttribute('dir', 'rtl');
  }
  localStorage.setItem('cv-rtl', !isRTL);
  updateRTLToggleText();
}

function updateRTLToggleText() {
  const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
  document.querySelectorAll('.rtl-toggle-text').forEach(el => {
    el.textContent = isRTL ? 'LTR' : 'RTL';
  });
  document.querySelectorAll('.rtl-btn').forEach(btn => {
    btn.title = isRTL ? 'Switch to LTR' : 'Switch to RTL';
    btn.setAttribute('aria-label', isRTL ? 'Switch to LTR' : 'Switch to RTL');
  });
}

/* ==========================================================
   NAVBAR
   ========================================================== */
function renderNavbar() {
  const navPlaceholder = document.getElementById('navbar-placeholder');
  if (!navPlaceholder) return;

  const currentPage = getCurrentPage();

  const navLinksHTML = NAV_LINKS.map(link => {
    const isActive = currentPage === link.href || (currentPage === '' && link.href === 'index.html');
    return `<a href="${link.href}" class="nav-link ${isActive ? 'active' : ''}">${link.text}</a>`;
  }).join('');

  const mobileNavLinksHTML = NAV_LINKS.map(link => {
    const isActive = currentPage === link.href || (currentPage === '' && link.href === 'index.html');
    return `<a href="${link.href}" class="mobile-nav-link ${isActive ? 'active' : ''}">${link.text}</a>`;
  }).join('');

  const isDark = document.documentElement.classList.contains('dark');
  const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

  navPlaceholder.innerHTML = `
    <nav class="navbar" id="main-navbar">
      <div class="navbar-container">
        <!-- Brand -->
        <a href="index.html" class="navbar-brand">
          ${getLogoSVG('logoBgNav')}
          <div class="brand-text">
            <span class="brand-top">Cinema Theatre</span>
            <span class="brand-bottom">CineVerse</span>
          </div>
        </a>

        <!-- Desktop Nav Links -->
        <div class="nav-links-desktop">
          ${navLinksHTML}
        </div>

        <!-- Right Actions -->
        <div class="navbar-actions">
          <!-- Dark Mode Toggle -->
          <button class="nav-toggle-btn" onclick="toggleDarkMode()" title="Toggle Dark Mode" aria-label="Toggle Dark Mode">
            <i class="fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} dark-toggle-icon"></i>
          </button>

          <!-- RTL Toggle -->
          <button class="nav-toggle-btn rtl-btn" onclick="toggleRTL()" title="${isRTL ? 'Switch to LTR' : 'Switch to RTL'}" aria-label="${isRTL ? 'Switch to LTR' : 'Switch to RTL'}">
            <span class="rtl-toggle-text">${isRTL ? 'LTR' : 'RTL'}</span>
          </button>

          <!-- CTA Buttons -->
          <a href="dashboard.html" class="btn btn-primary btn-sm nav-cta-btn">Dashboard</a>
          <a href="signup.html" class="btn btn-secondary btn-sm nav-cta-btn">Sign Up</a>

          <!-- Mobile Hamburger -->
          <button class="hamburger-btn" id="hamburger-btn" onclick="toggleMobileMenu(event)" aria-label="Toggle Menu" aria-expanded="false" aria-controls="mobile-menu">
            <i class="fa-solid fa-bars hamburger-icon"></i>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div class="mobile-menu" id="mobile-menu">
        <div class="mobile-menu-links">
          ${mobileNavLinksHTML}
        </div>
        <div class="mobile-menu-actions">
          <a href="dashboard.html" class="btn btn-primary btn-block">Dashboard</a>
          <a href="signup.html" class="btn btn-secondary btn-block">Sign Up</a>
        </div>
        <div class="mobile-menu-toggles">
          <button onclick="toggleDarkMode()" class="nav-toggle-btn" title="Toggle Dark Mode" aria-label="Toggle Dark Mode">
            <i class="fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} dark-toggle-icon"></i>
          </button>
          <button onclick="toggleRTL()" class="nav-toggle-btn rtl-btn" title="${isRTL ? 'Switch to LTR' : 'Switch to RTL'}" aria-label="${isRTL ? 'Switch to LTR' : 'Switch to RTL'}">
            <span class="rtl-toggle-text">${isRTL ? 'LTR' : 'RTL'}</span>
          </button>
        </div>
      </div>
    </nav>
    <div class="mobile-backdrop" id="mobile-backdrop" onclick="toggleMobileMenu(event)"></div>
  `;

  initNavbarScroll();
}

/* ----------------------------------------------------------
   Mobile Menu Toggle
   ---------------------------------------------------------- */
function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('mobile-backdrop');
  const btn = document.getElementById('hamburger-btn');
  if (menu) menu.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
    const icon = btn.querySelector('.hamburger-icon');
    if (icon) icon.className = 'fa-solid fa-bars hamburger-icon';
  }
}

function toggleMobileMenu(e) {
  if (e && e.stopPropagation) {
    e.stopPropagation();
  }
  const menu = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('mobile-backdrop');
  const btn = document.getElementById('hamburger-btn');
  if (!menu || !btn) return;

  const isOpen = !menu.classList.contains('open');
  menu.classList.toggle('open', isOpen);
  if (backdrop) backdrop.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
  const icon = btn.querySelector('.hamburger-icon');
  if (icon) {
    icon.className = isOpen
      ? 'fa-solid fa-xmark hamburger-icon'
      : 'fa-solid fa-bars hamburger-icon';
  }
}

document.addEventListener('click', function (e) {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('hamburger-btn');
  if (!menu || !menu.classList.contains('open')) return;

  if (btn && (btn === e.target || btn.contains(e.target))) return;
  if (e.target.closest && e.target.closest('.mobile-nav-link, .mobile-menu-actions a')) {
    closeMobileMenu();
    return;
  }
  if (menu.contains(e.target)) return;

  closeMobileMenu();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeMobileMenu();
    closeDashboardSidebar();
    if (typeof closeLogoutModal === 'function') closeLogoutModal();
  }
});

/* ----------------------------------------------------------
   Navbar Scroll Effect
   ---------------------------------------------------------- */
function initNavbarScroll() {
  const navbar = document.getElementById('main-navbar');
  if (!navbar) return;

  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================
   FOOTER
   ========================================================== */
function renderFooter() {
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (!footerPlaceholder) return;

  const currentYear = new Date().getFullYear();

  const quickLinksHTML = FOOTER_QUICK_LINKS.map(l =>
    `<li><a href="${l.href}" class="footer-link"><i class="fa-solid fa-chevron-right footer-link-icon"></i>${l.text}</a></li>`
  ).join('');

  const resourcesHTML = FOOTER_RESOURCES.map(l =>
    `<li><a href="${l.href}" class="footer-link"><i class="fa-solid fa-chevron-right footer-link-icon"></i>${l.text}</a></li>`
  ).join('');

  const socialsHTML = SOCIAL_LINKS.map(s =>
    `<a href="${s.href}" class="footer-social-link" aria-label="${s.label}" title="${s.label}"><i class="${s.icon}"></i></a>`
  ).join('');

  footerPlaceholder.innerHTML = `
    <footer class="site-footer">
      <div class="footer-main">
        <div class="container">
          <div class="footer-grid">
            <!-- Column 1 — Brand & Socials -->
            <div class="footer-col footer-brand-col">
              <a href="index.html" class="footer-brand">
                ${getLogoSVG('logoBgFooter')}
                <div class="brand-text">
                  <span class="brand-top">Cinema Theatre</span>
                  <span class="brand-bottom">CineVerse</span>
                </div>
              </a>
              <p class="footer-desc">Where Stories Come Alive. Your premier destination for the latest blockbusters, indie gems, and unforgettable cinematic experiences.</p>
              <div class="footer-socials">
                ${socialsHTML}
              </div>
            </div>

            <!-- Column 2 — Quick Links -->
            <div class="footer-col">
              <h4 class="footer-heading">Quick Links</h4>
              <ul class="footer-list">${quickLinksHTML}</ul>
            </div>

            <!-- Column 3 — Resources -->
            <div class="footer-col">
              <h4 class="footer-heading">Resources</h4>
              <ul class="footer-list">${resourcesHTML}</ul>
            </div>

            <!-- Column 4 — Newsletter -->
            <div class="footer-col">
              <h4 class="footer-heading">Newsletter</h4>
              <p class="footer-desc">Subscribe for the latest movie releases, exclusive offers, and behind-the-scenes content.</p>
              <form class="footer-newsletter" onsubmit="handleNewsletter(event)">
                <div class="newsletter-input-wrap">
                  <input type="email" class="newsletter-input" placeholder="Enter your email" required aria-label="Email for newsletter" />
                  <button type="submit" class="btn btn-primary newsletter-btn" aria-label="Subscribe">
                    <i class="fa-solid fa-paper-plane"></i>
                  </button>
                </div>
              </form>
              <p class="newsletter-hint"><i class="fa-solid fa-lock"></i> We respect your privacy. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <p class="footer-copyright">&copy; ${currentYear} CineVerse. All rights reserved.</p>
          <div class="footer-bottom-links">
            <a href="coming-soon.html" class="footer-bottom-link">Privacy Policy</a>
            <span class="footer-divider">|</span>
            <a href="coming-soon.html" class="footer-bottom-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

/* ----------------------------------------------------------
   Newsletter Handler
   ---------------------------------------------------------- */
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('.newsletter-input');
  if (input) {
    showToast('Thank you for subscribing!', 'success');
    input.value = '';
  }
}

/* ==========================================================
   TOAST NOTIFICATIONS
   ========================================================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icons = {
    success: 'fa-circle-check',
    error: 'fa-circle-xmark',
    warning: 'fa-triangle-exclamation',
    info: 'fa-circle-info'
  };

  toast.innerHTML = `
    <i class="fa-solid ${icons[type] || icons.info} toast-icon"></i>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()"><i class="fa-solid fa-xmark"></i></button>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ==========================================================
   BACK TO TOP
   ========================================================== */
function renderBackToTop() {
  if (document.getElementById('back-to-top')) return;

  const btn = document.createElement('button');
  btn.id = 'back-to-top';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });
}

/* ==========================================================
   SCROLL ANIMATIONS (Intersection Observer)
   ========================================================== */
function initScrollAnimations() {
  const staggerContainers = [
    '.movies-scroll-row', '.features-grid', '.formats-grid', '.upcoming-grid',
    '.testimonials-grid', '.offers-grid', '.stats-grid', '.grid-3',
    '.hero-glass-cards', '.showcase-small-grid', '.journey-timeline',
    '.panoramic-badges', '.pricing-grid', '.dp-side', '.food-grid',
    '.social-grid', '.mv-grid', '.team-grid', '.bento-grid', '.awards-grid',
    '.showtime-movies-list', '.screen-info-grid', '.steps-grid', '.poll-grid',
    '.trailers-grid', '.release-timeline', '.contact-cards-grid',
    '.social-connect-grid', '.metrics-grid', '.quick-actions-grid',
    '.dash-movies-grid'
  ];

  staggerContainers.forEach(selector => {
    document.querySelectorAll(selector).forEach(container => {
      const inHiddenTab = Boolean(container.closest('.dash-tab-content:not(.active)'));
      let idx = 0;
      Array.from(container.children).forEach(child => {
        if (child.nodeType !== 1) return;
        const hasAnimClass = child.matches('.fade-up, .slide-left, .slide-right, .scale-in, [data-animate]');
        if (!hasAnimClass) {
          child.classList.add('fade-up');
        }
        if (!inHiddenTab && idx > 0) {
          child.classList.add('stagger-' + Math.min((idx % 4) + 1, 4));
        }
        idx += 1;
      });
    });
  });

  const animatedElements = document.querySelectorAll(
    '.fade-up, .slide-left, .slide-right, .scale-in, [data-animate]'
  );

  if (!animatedElements.length) return;

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealElement(el) {
    el.classList.add('animated');
    if (el.classList.contains('stagger-1') || el.classList.contains('stagger-2') ||
        el.classList.contains('stagger-3') || el.classList.contains('stagger-4')) {
      setTimeout(() => {
        el.classList.remove('stagger-1', 'stagger-2', 'stagger-3', 'stagger-4');
      }, 900);
    }
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    animatedElements.forEach(revealElement);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
  );

  animatedElements.forEach(el => observer.observe(el));

  requestAnimationFrame(() => {
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    animatedElements.forEach(el => {
      if (el.classList.contains('animated')) return;
      if (el.closest('.dash-tab-content:not(.active)')) return;
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && rect.top < viewH * 0.96 && rect.bottom > 0) {
        revealElement(el);
        observer.unobserve(el);
      }
    });
  });
}

/* ==========================================================
   COUNTER ANIMATION
   ========================================================== */
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'), 10);
  const suffix = el.getAttribute('data-suffix') || '';
  const prefix = el.getAttribute('data-prefix') || '';
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = prefix + current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

/* ==========================================================
   COUNTDOWN TIMER
   ========================================================== */
function initCountdown(targetDate, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const target = new Date(targetDate).getTime();

  function update() {
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      container.innerHTML = '<span class="countdown-ended">Now Showing!</span>';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    container.innerHTML = `
      <div class="countdown-block">
        <span class="countdown-value">${String(days).padStart(2, '0')}</span>
        <span class="countdown-label">Days</span>
      </div>
      <div class="countdown-separator">:</div>
      <div class="countdown-block">
        <span class="countdown-value">${String(hours).padStart(2, '0')}</span>
        <span class="countdown-label">Hours</span>
      </div>
      <div class="countdown-separator">:</div>
      <div class="countdown-block">
        <span class="countdown-value">${String(mins).padStart(2, '0')}</span>
        <span class="countdown-label">Mins</span>
      </div>
      <div class="countdown-separator">:</div>
      <div class="countdown-block">
        <span class="countdown-value">${String(secs).padStart(2, '0')}</span>
        <span class="countdown-label">Secs</span>
      </div>
    `;

    requestAnimationFrame(update);
  }

  update();
}

/* ==========================================================
   HERO SLIDER
   ========================================================== */
function initHeroSlider(slides, containerId = 'hero-slider') {
  const container = document.getElementById(containerId);
  if (!container || !slides || !slides.length) return;

  let currentIndex = 0;
  let autoplayInterval = null;

  function renderSlide(index) {
    const slide = slides[index];
    container.innerHTML = `
      <div class="hero-slide" style="background-image: linear-gradient(to right, rgba(13,11,26,0.85), rgba(13,11,26,0.4)), url('${slide.image}');">
        <div class="hero-slide-content">
          ${slide.badge ? `<span class="hero-badge">${slide.badge}</span>` : ''}
          <h1 class="hero-title">${slide.title}</h1>
          <p class="hero-subtitle">${slide.subtitle}</p>
          <div class="hero-actions">
            ${slide.primaryBtn ? `<a href="${slide.primaryBtn.href}" class="btn btn-primary btn-lg"><i class="fa-solid ${slide.primaryBtn.icon || 'fa-ticket'}"></i> ${slide.primaryBtn.text}</a>` : ''}
            ${slide.secondaryBtn ? `<a href="${slide.secondaryBtn.href}" class="btn btn-outline-light btn-lg"><i class="fa-solid ${slide.secondaryBtn.icon || 'fa-play'}"></i> ${slide.secondaryBtn.text}</a>` : ''}
          </div>
        </div>
      </div>

      <!-- Slider Navigation -->
      <div class="hero-slider-nav">
        <button class="slider-btn slider-prev" onclick="changeSlide(-1)" aria-label="Previous Slide"><i class="fa-solid fa-chevron-left"></i></button>
        <div class="slider-dots">
          ${slides.map((_, i) => `<button class="slider-dot ${i === index ? 'active' : ''}" onclick="goToSlide(${i})" aria-label="Go to slide ${i + 1}"></button>`).join('')}
        </div>
        <button class="slider-btn slider-next" onclick="changeSlide(1)" aria-label="Next Slide"><i class="fa-solid fa-chevron-right"></i></button>
      </div>
    `;

    const slideEl = container.querySelector('.hero-slide');
    requestAnimationFrame(() => slideEl && slideEl.classList.add('active'));
  }

  window.changeSlide = function (dir) {
    currentIndex = (currentIndex + dir + slides.length) % slides.length;
    renderSlide(currentIndex);
    resetAutoplay();
  };

  window.goToSlide = function (index) {
    currentIndex = index;
    renderSlide(currentIndex);
    resetAutoplay();
  };

  function resetAutoplay() {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      renderSlide(currentIndex);
    }, 6000);
  }

  renderSlide(0);
  resetAutoplay();
}

/* ==========================================================
   FAQ / ACCORDION TOGGLE
   ========================================================== */
function initFaqToggle() {
  document.querySelectorAll('.faq-question, .accordion-header').forEach(btn => {
    if (btn.dataset.faqBound === 'true') return;
    btn.dataset.faqBound = 'true';
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item, .accordion-item');
      if (!item) return;

      const isOpen = item.classList.contains('open');

      // Close all siblings
      const parent = item.parentElement;
      if (parent) {
        parent.querySelectorAll('.faq-item.open, .accordion-item.open').forEach(openItem => {
          openItem.classList.remove('open');
          const icon = openItem.querySelector('.faq-icon, .accordion-icon');
          if (icon) icon.className = icon.className.replace('fa-minus', 'fa-plus').replace('fa-chevron-up', 'fa-chevron-down');
        });
      }

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        const icon = item.querySelector('.faq-icon, .accordion-icon');
        if (icon) icon.className = icon.className.replace('fa-plus', 'fa-minus').replace('fa-chevron-down', 'fa-chevron-up');
      }
    });
  });
}

/* ==========================================================
   PASSWORD TOGGLE
   ========================================================== */
function togglePasswordVisibility(inputId, toggleEl) {
  const input = document.getElementById(inputId);
  if (!input) return;

  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';

  const icon = typeof toggleEl === 'string' ? document.querySelector(toggleEl) : toggleEl;
  if (icon) {
    const i = icon.querySelector('i') || icon;
    i.className = isPassword
      ? 'fa-solid fa-eye-slash'
      : 'fa-solid fa-eye';
  }
}

/* ==========================================================
   AUTH PAGE INIT
   ========================================================== */
function initAuthPage() {
  initDarkMode();
  initRTL();

  // Social login buttons HTML helper
  window.getSocialLoginHTML = function () {
    return `
      <div class="social-login-grid">
        <button type="button" class="btn btn-social" onclick="showToast('Google sign-in coming soon', 'info')">
          ${GOOGLE_SVG}
          <span>Google</span>
        </button>
        <button type="button" class="btn btn-social" onclick="showToast('Apple sign-in coming soon', 'info')">
          ${APPLE_SVG}
          <span>Apple</span>
        </button>
        <button type="button" class="btn btn-social" onclick="showToast('Facebook sign-in coming soon', 'info')">
          ${FACEBOOK_SVG}
          <span>Facebook</span>
        </button>
      </div>
    `;
  };

  window.getAuthDividerHTML = function (text = 'or continue with') {
    return `
      <div class="auth-divider">
        <span class="auth-divider-line"></span>
        <span class="auth-divider-text">${text}</span>
        <span class="auth-divider-line"></span>
      </div>
    `;
  };
}

/* ==========================================================
   TAB SWITCHING
   ========================================================== */
function initTabs() {
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const tabs = group.querySelectorAll('[data-tab]');
    const panels = group.querySelectorAll('[data-tab-panel]');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');

        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        const targetPanel = group.querySelector(`[data-tab-panel="${target}"]`);
        if (targetPanel) targetPanel.classList.add('active');
      });
    });
  });
}

/* ==========================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ========================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ==========================================================
   DASHBOARD SIDEBAR TOGGLE
   ========================================================== */
function toggleDashboardSidebar() {
  const sidebar = document.getElementById('dashboard-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar) sidebar.classList.toggle('open');
  if (overlay) overlay.classList.toggle('visible');
}

function closeDashboardSidebar() {
  const sidebar = document.getElementById('dashboard-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('visible');
}

/* ==========================================================
   GENERIC TABLE SEARCH
   ========================================================== */
function initTableSearch(inputId, tableId) {
  const input = document.getElementById(inputId);
  const table = document.getElementById(tableId);
  if (!input || !table) return;

  input.addEventListener('input', () => {
    const filter = input.value.toLowerCase();
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(filter) ? '' : 'none';
    });
  });
}

/* ==========================================================
   PARALLAX EFFECT (subtle viewport-centered rAF)
   ========================================================== */
function initParallax() {
  const elements = document.querySelectorAll('[data-parallax]');
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let ticking = false;

  function updateParallax() {
    ticking = false;
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    if (!viewH) return;

    elements.forEach(el => {
      const target = el.closest('.luxury-showcase-grid') || el.parentElement || el;
      const rect = target.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > viewH + 120) return;

      const centerOffset = ((rect.top + rect.height / 2) - (viewH / 2)) / viewH;
      const clamped = Math.max(-1, Math.min(1, centerOffset));
      const range = parseFloat(el.getAttribute('data-parallax')) || 20;
      const shift = (clamped * range).toFixed(2);

      if (el.getAttribute('data-parallax-mode') === 'var') {
        el.style.setProperty('--parallax-y', `${shift}px`);
      } else {
        el.style.transform = `translate3d(0, ${shift}px, 0)`;
      }
    });
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateParallax);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateParallax();
}

/* ==========================================================
   TYPED TEXT EFFECT
   ========================================================== */
function initTypedText(elementId, texts, speed = 80, pause = 2000) {
  const el = document.getElementById(elementId);
  if (!el) return;

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = texts[textIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? speed / 2 : speed;

    if (!isDeleting && charIndex === current.length) {
      delay = pause;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

/* ==========================================================
   LIGHTBOX / MODAL
   ========================================================== */
function openLightbox(src, alt = '') {
  let lb = document.getElementById('cv-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'cv-lightbox';
    lb.className = 'lightbox-overlay';
    lb.innerHTML = `
      <button class="lightbox-close" onclick="closeLightbox()" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      <img class="lightbox-img" src="" alt="" />
    `;
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
    document.body.appendChild(lb);
  }

  const img = lb.querySelector('.lightbox-img');
  img.src = src;
  img.alt = alt;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('cv-lightbox');
  if (lb) {
    lb.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ==========================================================
   FORM VALIDATION HELPER
   ========================================================== */
function validateForm(formEl) {
  let isValid = true;
  const inputs = formEl.querySelectorAll('[required]');

  inputs.forEach(input => {
    removeFieldError(input);

    if (!input.value.trim()) {
      showFieldError(input, 'This field is required');
      isValid = false;
    } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      showFieldError(input, 'Please enter a valid email');
      isValid = false;
    }
  });

  return isValid;
}

function showFieldError(input, message) {
  input.classList.add('input-error');
  const err = document.createElement('span');
  err.className = 'field-error-msg';
  err.textContent = message;
  input.parentElement.appendChild(err);
}

function removeFieldError(input) {
  input.classList.remove('input-error');
  const existing = input.parentElement.querySelector('.field-error-msg');
  if (existing) existing.remove();
}

/* ==========================================================
   PRICING TOGGLE
   ========================================================== */
function initPricingToggle() {
  const toggle = document.getElementById('pricing-toggle');
  if (!toggle) return;

  toggle.addEventListener('change', () => {
    const isAnnual = toggle.checked;
    document.querySelectorAll('[data-monthly]').forEach(el => {
      el.textContent = isAnnual
        ? el.getAttribute('data-annual')
        : el.getAttribute('data-monthly');
    });
    document.querySelectorAll('[data-billing-period]').forEach(el => {
      el.textContent = isAnnual ? '/year' : '/month';
    });
  });
}

/* ==========================================================
   FILTER / SORT HELPERS
   ========================================================== */
function filterCards(filterValue, containerSelector = '.cards-grid', cardSelector = '.card') {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const cards = container.querySelectorAll(cardSelector);
  cards.forEach(card => {
    const category = card.getAttribute('data-category') || '';
    if (filterValue === 'all' || category === filterValue) {
      card.style.display = '';
      card.classList.add('fade-up', 'animated');
    } else {
      card.style.display = 'none';
    }
  });
}

/* ==========================================================
   UPCOMING FILM PREMIERES — LIVE COUNTDOWNS & REMINDERS
   ========================================================== */
function initPremiereCountdowns() {
  const cards = document.querySelectorAll('.premiere-card[data-release]');
  if (!cards.length) return;

  function renderAll() {
    const now = Date.now();
    cards.forEach(card => {
      const targetStr = card.getAttribute('data-release');
      const targetMs = new Date(targetStr).getTime();
      const box = card.querySelector('[data-premiere-countdown]');
      if (!box || Number.isNaN(targetMs)) return;

      const diff = targetMs - now;
      if (diff <= 0) {
        box.innerHTML = '<span class="premiere-cd-label"><i class="fa-solid fa-film"></i> Now Playing</span>';
        return;
      }

      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);

      const dEl = box.querySelector('.pc-days');
      const hEl = box.querySelector('.pc-hours');
      const mEl = box.querySelector('.pc-mins');
      const sEl = box.querySelector('.pc-secs');
      if (dEl) dEl.textContent = `${String(d).padStart(2, '0')}d`;
      if (hEl) hEl.textContent = `${String(h).padStart(2, '0')}h`;
      if (mEl) mEl.textContent = `${String(m).padStart(2, '0')}m`;
      if (sEl) sEl.textContent = `${String(s).padStart(2, '0')}s`;
    });
  }

  renderAll();
  setInterval(renderAll, 1000);
}

function togglePremiereReminder(btn, title) {
  if (!btn) return;
  const active = btn.classList.toggle('is-reminded');
  btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  const icon = btn.querySelector('i');
  const text = btn.querySelector('span');
  if (icon) icon.className = active ? 'fa-solid fa-check' : 'fa-regular fa-bell';
  if (text) text.textContent = active ? 'Reminder Set' : 'Notify Me';
  showToast(
    active
      ? `Reminder set! You'll be notified when ${title} premieres.`
      : `Reminder removed for ${title}.`,
    active ? 'success' : 'info'
  );
}

/* ==========================================================
   INITIALIZE ALL (called by pages)
   ========================================================== */
function initComponents(options = {}) {
  const {
    skipNavbar = false,
    skipFooter = false,
    skipBackToTop = false,
    isAuth = false,
    isDashboard = false,
    isFullscreen = false
  } = options;

  // Always init dark mode & RTL
  initDarkMode();
  initRTL();

  // Auth pages: minimal init
  if (isAuth) {
    initAuthPage();
    return;
  }

  // Fullscreen pages (404, coming-soon): might skip nav/footer
  if (isFullscreen) {
    if (!skipNavbar) renderNavbar();
    if (!skipFooter) renderFooter();
    if (!skipBackToTop) renderBackToTop();
    initScrollAnimations();
    return;
  }

  // Dashboard has its own layout
  if (isDashboard) {
    initScrollAnimations();
    initCounterAnimation();
    initTabs();
    initSmoothScroll();
    return;
  }

  // Standard pages
  if (!skipNavbar) renderNavbar();
  if (!skipFooter) renderFooter();
  if (!skipBackToTop) renderBackToTop();

  initScrollAnimations();
  initCounterAnimation();
  initFaqToggle();
  initTabs();
  initSmoothScroll();
  initParallax();
  initPricingToggle();
  initPremiereCountdowns();
}

/* ==========================================================
   DOM READY
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Auto-init if page has data attributes
  const body = document.body;
  if (body.hasAttribute('data-auto-init')) {
    const options = {
      skipNavbar: body.getAttribute('data-skip-navbar') === 'true',
      skipFooter: body.getAttribute('data-skip-footer') === 'true',
      isAuth: body.getAttribute('data-auth') === 'true',
      isDashboard: body.getAttribute('data-dashboard') === 'true',
      isFullscreen: body.getAttribute('data-fullscreen') === 'true'
    };
    initComponents(options);
  }
});
