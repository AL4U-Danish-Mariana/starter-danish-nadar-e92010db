const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.13 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));


(function () {
  const root = document.documentElement;
  const button = document.querySelector('.site-theme-toggle');
  const apply = (mode) => {
    root.dataset.mode = mode;
    localStorage.setItem('starter_site_mode', mode);
    if (button) button.textContent = mode === 'dark' ? '☀' : '☾';
  };
  apply(localStorage.getItem('starter_site_mode') || 'light');
  button?.addEventListener('click', () => apply(root.dataset.mode === 'dark' ? 'light' : 'dark'));
})();
