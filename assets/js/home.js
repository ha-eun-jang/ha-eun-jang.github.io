// Publication filters, and the Home/Research tab highlight while scrolling.
const buttons = document.querySelectorAll('.filters button');
buttons.forEach(b => b.addEventListener('click', () => {
  buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.pub-item').forEach(p => p.hidden = b.dataset.f !== 'all' && p.dataset.kind !== b.dataset.f);
}));
const pubs = document.getElementById('publications');
const mark = () => {
  const low = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const tab = scrollY > 0 && (low || pubs.getBoundingClientRect().top < innerHeight * .4) ? 'research' : 'home';
  document.querySelectorAll('.tabs a[data-tab]').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
};
addEventListener('scroll', mark, { passive: true });
mark();
