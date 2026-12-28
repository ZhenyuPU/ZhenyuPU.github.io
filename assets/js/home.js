(function () {
  'use strict';

  var body = document.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Mobile navigation
     ========================================================================== */
  var nav = document.getElementById('home-nav');
  var navToggle = document.querySelector('.home-nav-toggle');
  var mobileBreakpoint = 900;

  function closeNav(returnFocus) {
    if (!nav || !navToggle || !nav.classList.contains('is-open')) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) navToggle.focus();
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link) closeNav(false);
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav(true);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > mobileBreakpoint) closeNav(false);
    });
  }

  /* Smooth in-page scrolling
     ========================================================================== */
  var anchorLinks = Array.prototype.slice.call(document.querySelectorAll('a[href^="#"]'));

  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      var target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      closeNav(false);

      target.scrollIntoView({
        behavior: reduceMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });

      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', hash);
      }
    });
  });

  /* Scroll spy
     ========================================================================== */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      return section ? { id: id, section: section } : null;
    })
    .filter(Boolean);

  function setActiveSection(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateActiveSection() {
    if (!sections.length) return;

    var offset = 56 + Math.min(220, window.innerHeight * 0.3);
    var scrollPosition = window.scrollY + offset;
    var current = sections[0];

    sections.forEach(function (item) {
      if (item.section.offsetTop <= scrollPosition) current = item;
    });

    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = sections[sections.length - 1];

    setActiveSection(current.id);
  }

  var spyTicking = false;

  function requestSpyUpdate() {
    if (spyTicking) return;
    spyTicking = true;
    window.requestAnimationFrame(function () {
      updateActiveSection();
      spyTicking = false;
    });
  }

  if (sections.length) {
    window.addEventListener('scroll', requestSpyUpdate, { passive: true });
    window.addEventListener('resize', requestSpyUpdate);
    window.addEventListener('load', requestSpyUpdate);
    updateActiveSection();
  }

  var twin = document.querySelector('.twin');
  if (twin) {
    var screens = twin.querySelectorAll('.twin-screen');
    var statusText = twin.querySelector('.twin-status');
    var activeScreen = 0;

    function moveScreen(step) {
      screens[activeScreen].hidden = true;
      activeScreen = (activeScreen + step + screens.length) % screens.length;
      var screen = screens[activeScreen];
      screen.hidden = false;
      statusText.textContent = screen.dataset.label + ' \u00b7 ' + (activeScreen + 1) + ' / ' + screens.length;
    }

    if (screens.length) {
      moveScreen(0);
      twin.querySelector('.twin-prev').addEventListener('click', function () { moveScreen(-1); });
      twin.querySelector('.twin-next').addEventListener('click', function () { moveScreen(1); });
    }
  }

  /* Project image lightbox
     ========================================================================== */
  var lightbox = document.getElementById('image-lightbox');
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));

  if (!lightbox || !triggers.length) return;

  var lightboxImage = lightbox.querySelector('#lightbox-image');
  var lightboxCaption = lightbox.querySelector('#lightbox-caption');
  var closeButton = lightbox.querySelector('.lightbox__close');
  var prevButton = lightbox.querySelector('.lightbox__nav--prev');
  var nextButton = lightbox.querySelector('.lightbox__nav--next');
  var currentIndex = 0;
  var lastTrigger = null;

  if (typeof lightbox.showModal !== 'function') {
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        window.open(trigger.getAttribute('data-lightbox-src'), '_blank', 'noopener');
      });
    });
    return;
  }

  function renderSlide(index) {
    currentIndex = (index + triggers.length) % triggers.length;
    var trigger = triggers[currentIndex];

    lightboxImage.src = trigger.getAttribute('data-lightbox-src');
    lightboxImage.alt = trigger.getAttribute('data-lightbox-alt') || '';
    lightboxCaption.textContent = trigger.getAttribute('data-lightbox-caption') || '';

    var hasMultiple = triggers.length > 1;
    prevButton.hidden = !hasMultiple;
    nextButton.hidden = !hasMultiple;
  }

  function openLightbox(index, trigger) {
    renderSlide(index);
    lastTrigger = trigger;
    body.classList.add('lightbox-open');
    lightbox.showModal();
    closeButton.focus();
  }

  triggers.forEach(function (trigger, index) {
    trigger.addEventListener('click', function () {
      openLightbox(index, trigger);
    });
  });

  closeButton.addEventListener('click', function () {
    lightbox.close();
  });

  prevButton.addEventListener('click', function () {
    renderSlide(currentIndex - 1);
  });

  nextButton.addEventListener('click', function () {
    renderSlide(currentIndex + 1);
  });

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderSlide(currentIndex + 1);
    }
  });

  lightbox.addEventListener('close', function () {
    body.classList.remove('lightbox-open');
    lightboxImage.removeAttribute('src');
    lightboxImage.alt = '';
    if (lastTrigger) lastTrigger.focus();
  });
})();
