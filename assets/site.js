document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.navlinks');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('show');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
  }

  document.querySelectorAll('.dropbtn').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const dropdown = button.closest('.dropdown');
      const isOpen = dropdown.classList.toggle('open');
      button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.dropdown')) {
      document.querySelectorAll('.dropdown.open').forEach((dropdown) => {
        dropdown.classList.remove('open');
        const button = dropdown.querySelector('.dropbtn');
        if (button) button.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.querySelectorAll('[data-mail-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent(`Website enquiry: ${data.get('subject') || 'General enquiry'}`);
      const body = encodeURIComponent(
        `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nOrganisation: ${data.get('organisation') || ''}\n\n${data.get('message')}`
      );
      window.location.href = `mailto:kashojohub@gmail.com?subject=${subject}&body=${body}`;
      const status = form.querySelector('.form-status');
      if (status) {
        status.textContent = 'Your email app should now open with your message ready to send.';
      }
    });
  });
});


// Animate homepage impact figures once when the figures enter the viewport.
document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const format = (value, el) => el.dataset.format === 'comma' ? Math.round(value).toLocaleString('en-US') : Math.round(value).toString();
  const animate = (el) => {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';
    const target = Number(el.dataset.count || 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = format(target, el); return; }
    const duration = 1500;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = format(target * eased, el);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animate(entry.target); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.35 });
    counters.forEach((counter) => observer.observe(counter));
  } else { counters.forEach(animate); }
});

// Light up the enterprise stages one after another when they come into view.
document.addEventListener('DOMContentLoaded', () => {
  const list = document.querySelector('.stages');
  if (!list || !('IntersectionObserver' in window)) return;
  list.classList.add('waiting');
  const watcher = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      list.classList.remove('waiting');
      watcher.disconnect();
    }
  }, { threshold: 0.9 });
  watcher.observe(list);
});
