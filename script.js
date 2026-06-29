(function () {
  'use strict';

  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');
  const revealElements = document.querySelectorAll('.reveal');

  /* Mobile menu */
  function toggleMenu() {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', toggleMenu);

  mobileNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mobileNav.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* Active nav highlight */
  function updateActiveNav() {
    const scrollPos = window.scrollY + 200;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        allNavLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }

  /* Scroll reveal */
  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(function (el, index) {
      const top = el.getBoundingClientRect().top;
      if (top < windowHeight - 100) {
        el.style.transitionDelay = (index % 4) * 0.05 + 's';
        el.classList.add('visible');
      }
    });
  }

  /* Job/trait item hover accent (desktop) */
  function initHoverItems() {
    const items = document.querySelectorAll('.job-item, .trait-item, .vision-item');

    items.forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        items.forEach(function (other) {
          if (other !== item) {
            other.style.opacity = '0.5';
          }
        });
      });

      item.addEventListener('mouseleave', function () {
        items.forEach(function (other) {
          other.style.opacity = '1';
        });
      });
    });
  }

  /* Init */
  window.addEventListener('scroll', function () {
    updateActiveNav();
    revealOnScroll();
  }, { passive: true });

  window.addEventListener('load', function () {
    updateActiveNav();
    revealOnScroll();
    initHoverItems();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      menuToggle.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
})();
