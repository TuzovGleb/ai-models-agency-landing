// ═══════════════════ HEADER SCROLL ═══════════════════
const header = document.getElementById('header');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 50);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// ═══════════════════ MOBILE NAV ═══════════════════
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobile-nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  mobileNav.classList.toggle('hidden');
});

// Close mobile nav on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    mobileNav.classList.add('hidden');
  });
});

// ═══════════════════ SMOOTH SCROLL ═══════════════════
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ═══════════════════ SCROLL REVEAL ═══════════════════
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ═══════════════════ COUNTER ANIMATION ═══════════════════
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

function animateCounter(el) {
  const display = el.dataset.display;
  const suffix = el.dataset.suffix || '';
  const target = parseFloat(display);
  const duration = 2000;
  const start = performance.now();
  const isFloat = display.includes('.');

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;

    if (isFloat) {
      el.textContent = current.toFixed(1) + suffix;
    } else {
      el.textContent = Math.floor(current).toLocaleString() + suffix;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ═══════════════════ FAQ ACCORDION ═══════════════════
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-btn');
  btn.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-btn').setAttribute('aria-expanded', 'false');
    });

    // Open clicked (if wasn't active)
    if (!isActive) {
      item.classList.add('active');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ═══════════════════ FORM ═══════════════════
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Collect form data
  const data = new FormData(form);
  const entries = Object.fromEntries(data.entries());

  // Show success (replace with actual form submission endpoint)
  formStatus.textContent = 'Заявка отправлена! Мы свяжемся с вами в течение 2 часов.';
  formStatus.className = 'text-center text-sm text-accent mt-4';
  formStatus.classList.remove('hidden');
  form.reset();

  // Hide status after 5s
  setTimeout(() => {
    formStatus.classList.add('hidden');
  }, 5000);

  // TODO: Replace with actual submission
  // fetch('https://formspree.io/f/YOUR_ID', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(entries)
  // });
});
