// ============================================================
// DJ ZUBY — script.js
// ============================================================

(function () {
  'use strict';

  // ── NAV: scroll effect & hamburger ──────────────────────────
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  toggle.addEventListener('click', function () {
    toggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // ── SCROLL REVEAL ────────────────────────────────────────────
  function addRevealClass(selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.classList.add('reveal');
    });
  }

  addRevealClass('.about-grid');
  addRevealClass('.show-card');
  addRevealClass('.shows-more');
  addRevealClass('.gallery-item');
  addRevealClass('.contact-form');
  addRevealClass('.contact-card');
  addRevealClass('.share-buttons');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });

  // ── GALLERY LIGHTBOX ─────────────────────────────────────────
  var lightbox     = document.getElementById('lightbox');
  var lightboxImg  = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  // ── SHARE BUTTONS ────────────────────────────────────────────
  var pageUrl   = encodeURIComponent(window.location.href);
  var pageTitle = encodeURIComponent('Check out DJ Zuby — International Female DJ!');

  document.getElementById('shareWa').addEventListener('click', function () {
    window.open('https://wa.me/?text=' + pageTitle + '%20' + pageUrl, '_blank', 'noopener');
  });

  document.getElementById('shareFb').addEventListener('click', function () {
    window.open('https://www.facebook.com/sharer/sharer.php?u=' + pageUrl, '_blank', 'noopener');
  });

  document.getElementById('shareTw').addEventListener('click', function () {
    window.open('https://twitter.com/intent/tweet?text=' + pageTitle + '&url=' + pageUrl, '_blank', 'noopener');
  });

  document.getElementById('shareCopy').addEventListener('click', function () {
    var btn = document.getElementById('shareCopy');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(function () {
        showCopyFeedback(btn);
      });
    } else {
      // fallback
      var ta = document.createElement('textarea');
      ta.value = window.location.href;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showCopyFeedback(btn);
    }
  });

  function showCopyFeedback(btn) {
    var original = btn.innerHTML;
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Copied!';
    btn.style.color = '#4cc9f0';
    setTimeout(function () {
      btn.innerHTML = original;
      btn.style.color = '';
    }, 2000);
  }

  // ── CONTACT FORM ─────────────────────────────────────────────
  var form        = document.getElementById('contactForm');
  var formStatus  = document.getElementById('formStatus');
  var submitBtn   = document.getElementById('formSubmitBtn');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name  = document.getElementById('fname').value.trim();
    var email = document.getElementById('femail').value.trim();

    if (!name || !email) {
      setStatus('Please fill in your name and email.', 'error');
      return;
    }
    if (!isValidEmail(email)) {
      setStatus('Please enter a valid email address.', 'error');
      return;
    }

    // Build mailto link
    var eventType = document.getElementById('fevent').value;
    var eventDate = document.getElementById('fdate').value;
    var phone     = document.getElementById('fphone').value.trim();
    var message   = document.getElementById('fmsg').value.trim();

    var body = [
      'Name: ' + name,
      'Email: ' + email,
      phone     ? 'Phone: ' + phone      : '',
      eventType ? 'Event Type: ' + eventType : '',
      eventDate ? 'Event Date: ' + eventDate : '',
      message   ? '\nMessage:\n' + message   : '',
    ].filter(Boolean).join('\n');

    var mailto = 'mailto:zubi.majeed03@gmail.com'
      + '?subject=' + encodeURIComponent('Booking Enquiry from ' + name)
      + '&body='    + encodeURIComponent(body);

    // Open mailto
    window.location.href = mailto;

    setStatus('Opening your email client — your enquiry is ready to send!', 'success');
    submitBtn.disabled = true;
    setTimeout(function () {
      submitBtn.disabled = false;
      setStatus('', '');
    }, 6000);
  });

  function setStatus(msg, type) {
    formStatus.textContent = msg;
    formStatus.className = 'form-status ' + type;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

})();
