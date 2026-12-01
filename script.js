const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');

function setMenu(open) {
  if (!menuBtn || !navLinks) return;
  navLinks.classList.toggle('open', open);
  nav?.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
document.addEventListener('click', event => { if (!nav?.contains(event.target)) setMenu(false); });
const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 12);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch (_) {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101014' : '#f7f8fc');
  themeToggle?.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}
applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
themeToggle?.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

const projectCards = [...document.querySelectorAll('[data-category]')];
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    projectCards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
    document.querySelector('.work-grid').hidden = filter === 'systems';
    document.querySelector('.systems-grid').hidden = filter === 'deployed';
    const visibleCount = projectCards.filter(card => !card.hidden).length;
    document.getElementById('filterStatus').textContent = `Showing ${visibleCount} ${filter === 'all' ? '' : filter + ' '}projects.`;
  });
});

document.getElementById('copyEmail')?.addEventListener('click', async () => {
  const status = document.getElementById('copyStatus');
  try {
    await navigator.clipboard.writeText('siddharthraj600@gmail.com');
    status.textContent = 'Email copied!';
  } catch (_) {
    status.textContent = 'Select the email address above to copy it.';
  }
});

if ('IntersectionObserver' in window && navLinks) {
  const links = [...navLinks.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const active = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
