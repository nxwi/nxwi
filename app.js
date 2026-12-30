// Progressive enhancement only: all content lives in index.html.
(function () {
  // Links shared from the previous multi-page version (#/work, #/about, ...)
  const legacy = location.hash.match(/^#\/(work|about|contact)?/);
  if (legacy) {
    const target = { work: 'experience', about: 'about', contact: 'contact' }[legacy[1]] || 'top';
    location.replace('#' + target);
  }

  const nav = document.getElementById('nav');
  const menuBtn = document.querySelector('.menu-btn');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

  // Highlight the section being read
  const links = [...nav.querySelectorAll('a')];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('active', a.hash === '#' + entry.target.id));
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('main > section').forEach((s) => observer.observe(s));

  const copyBtn = document.querySelector('[data-copy]');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      copyBtn.textContent = 'Copied';
    } catch {
      copyBtn.textContent = 'Copy failed';
    }
    setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2000);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
