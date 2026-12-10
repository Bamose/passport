export function scrollToHash(href: string) {
  const target = document.querySelector(href);
  if (!target) {
    return;
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  window.history.replaceState(null, '', href);
}
