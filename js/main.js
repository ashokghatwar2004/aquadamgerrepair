// Mobile navigation toggle and simple dropdown control
(function () {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('site-menu');
  const dropdown = document.querySelector('.nav__dropdown');
  const dropdownBtn = document.querySelector('.nav__dropdown-btn');

  if (!toggle || !menu) return;

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
  }

  toggle.addEventListener('click', function () {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenu(!isOpen);
  });

  // Close on outside click (mobile)
  document.addEventListener('click', function (e) {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    if (!isOpen) return;
    const within = e.target.closest('.nav') || e.target.closest('#navToggle');
    if (!within) setMenu(false);
  });

  // Dropdown
  if (dropdown && dropdownBtn) {
    dropdownBtn.addEventListener('click', function () {
      const expanded = dropdown.getAttribute('aria-expanded') === 'true';
      dropdown.setAttribute('aria-expanded', String(!expanded));
    });
    // Close dropdown when focus leaves
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) dropdown.setAttribute('aria-expanded', 'false');
    });
  }
})();

// Promo form: simple validation + fake submit with success message
(function () {
  const form = document.getElementById('promoForm');
  const emailInput = document.getElementById('promoEmail');
  const message = document.getElementById('promoMessage');
  if (!form) return;

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!isValidEmail(email)) {
      message.textContent = 'Please enter a valid email address.';
      message.style.color = '#ffd35a';
      emailInput.focus();
      return;
    }

    // Simulate async API request
    message.textContent = 'Sending...';
    message.style.color = '#b7cec8';
    setTimeout(function () {
      message.textContent = 'Success! Your discount code has been sent.';
      message.style.color = '#a4f65c';
      form.reset();
    }, 900);
  });
})();

// Footer subscribe form
(function () {
  const form = document.getElementById('subscribeForm');
  const emailInput = document.getElementById('subscribeEmail');
  const message = document.getElementById('subscribeMessage');
  if (!form) return;
  function isValidEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!isValidEmail(email)) { message.textContent = 'Enter a valid email.'; message.style.color = '#0e1f17'; return; }
    message.textContent = 'Subscribing...'; message.style.color = '#2b4d3f';
    setTimeout(function () { message.textContent = 'Thanks for subscribing!'; message.style.color = '#1c5d3e'; form.reset(); }, 900);
  });
})();

// Contact form validation and fake submit
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const nameEl = document.getElementById('cName');
  const emailEl = document.getElementById('cEmail');
  const locEl = document.getElementById('cLocation');
  const agreeEl = document.getElementById('cAgree');
  const msg = document.getElementById('contactMessage');
  function isValidEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (!nameEl.value.trim()) { msg.textContent = 'Please enter your name.'; msg.style.color = '#d86161'; nameEl.focus(); return; }
    if (!isValidEmail(emailEl.value.trim())) { msg.textContent = 'Please enter a valid email.'; msg.style.color = '#d86161'; emailEl.focus(); return; }
    if (!locEl.value) { msg.textContent = 'Please select a location.'; msg.style.color = '#d86161'; locEl.focus(); return; }
    if (!agreeEl.checked) { msg.textContent = 'Please accept the terms.'; msg.style.color = '#d86161'; agreeEl.focus(); return; }
    msg.textContent = 'Sending...'; msg.style.color = '#3e6b61';
    setTimeout(function(){ msg.textContent = 'Message sent! We will get back to you shortly.'; msg.style.color = '#1c5d3e'; form.reset(); }, 1000);
  });
})();

// FAQ accordion
(function () {
  const container = document.querySelector('.faq__items');
  if (!container) return;
  container.addEventListener('click', function (e) {
    const btn = e.target.closest('.faq__btn');
    if (!btn) return;
    const item = btn.parentElement;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    item.setAttribute('aria-expanded', String(!expanded));
  });
})();


