const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
if (toggle && nav) {
  toggle.hidden = false;
  nav.classList.add('enhanced');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      toggle.focus();
    }
  });
}

const toc = document.querySelector('.toc');
if (toc) {
  const mobile = matchMedia('(max-width: 767px)');
  const update = () => { toc.open = !mobile.matches; };
  update();
  mobile.addEventListener('change', update);
}

const sidebar = document.querySelector('.article-sidebar');
if (sidebar && 'ResizeObserver' in window) {
  const updateSticky = () => {
    const inset = parseFloat(getComputedStyle(sidebar).top);
    sidebar.classList.toggle('is-sticky', sidebar.offsetHeight + 2 * inset <= window.innerHeight);
  };
  new ResizeObserver(updateSticky).observe(sidebar);
  window.addEventListener('resize', updateSticky);
  updateSticky();
}
