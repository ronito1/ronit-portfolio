(() => {
  const root = document.documentElement;
  root.classList.replace('no-js', 'js');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero: type the command, then print the response line by line.
  const cmd = document.querySelector('[data-type]');
  const lines = [...document.querySelectorAll('.out .ln')];
  const reveal = () => lines.forEach((l, k) => setTimeout(() => l.classList.add('on'), reduced ? 0 : 200 + k * 110));

  if (cmd && !reduced) {
    const text = cmd.dataset.type;
    let i = 0;
    cmd.textContent = '';
    const t = setInterval(() => {
      cmd.textContent = text.slice(0, ++i);
      if (i >= text.length) { clearInterval(t); reveal(); }
    }, 34);
  } else {
    reveal();
  }

  // Projects: run each pipeline once as its card scrolls into view.
  const cards = document.querySelectorAll('.card');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('go'); io.unobserve(e.target); }
    }), { threshold: 0.5 });
    cards.forEach(c => io.observe(c));

    // Nav: mark the section currently in view.
    const links = [...document.querySelectorAll('.nav nav a')];
    const spy = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.hash === '#' + e.target.id
        ? a.setAttribute('aria-current', 'true')
        : a.removeAttribute('aria-current'));
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(a => { const s = document.querySelector(a.hash); if (s) spy.observe(s); });
  }
})();
