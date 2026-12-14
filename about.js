// ظهور عناصر قسم "من نحن" عند الوصول إليها
(() => {
  const items = document.querySelectorAll('.about-text, .about-figure, .about-feature');
  if (!('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  items.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
})();
