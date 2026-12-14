// ===== منتجاتنا: عدّل الأسماء والأوصاف والصور من هنا =====
(() => {
  const products = [
    { name: 'سجادة المسجد الفاخرة',     desc: 'وصف المنتج', image: 'images/carpet-blue-mosque.jpg' },
    { name: 'سجادة الصلاة المميزة',     desc: 'وصف المنتج', image: 'images/carpet-green-prayer.jpg' },
    { name: 'سجادة المسجد الملكية',     desc: 'وصف المنتج', image: 'images/carpet-red-royal.jpg' },
    { name: 'سجادة فندقية فاخرة',       desc: 'وصف المنتج', image: 'images/carpet-green-hotel.jpg' },
    { name: 'سجادة المساجد التقليدية',  desc: 'وصف المنتج', image: 'images/carpet-red-classic.jpg' },
    { name: 'سجادة القاعات الكبرى',     desc: 'وصف المنتج', image: 'images/carpet-beige-halls.jpg' }
  ];

  // مؤقتًا: نكرر المنتجات لتظهر 3 صفحات. احذف السطر بعد إضافة منتجاتك
  const list = [...products, ...products, ...products];
  const PER_PAGE = 6;

  const root = document.getElementById('products');
  const track = root.querySelector('.products-track');
  const dotsBox = root.querySelector('.products-dots');
  const pages = [];
  const dots = [];
  let current = 0;

  for (let i = 0; i < list.length; i += PER_PAGE) {
    const page = document.createElement('div');
    page.className = 'products-page';

    list.slice(i, i + PER_PAGE).forEach(p => {
      const card = document.createElement('article');
      card.className = 'product-card';
      const img = document.createElement('img');
      img.src = p.image;
      img.alt = p.name;
      const title = document.createElement('h3');
      title.textContent = p.name;
      const desc = document.createElement('p');
      desc.textContent = p.desc;
      card.append(img, title, desc);
      page.appendChild(card);
    });

    track.appendChild(page);
    pages.push(page);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'الصفحة ' + pages.length);
    dot.addEventListener('click', () => show(dots.indexOf(dot)));
    dotsBox.appendChild(dot);
    dots.push(dot);
  }

  function show(index) {
    current = (index + pages.length) % pages.length;
    // في اتجاه RTL تكون الصفحات مرتبة من اليمين إلى اليسار
    track.style.transform = `translateX(${current * 100}%)`;
    pages.forEach((page, i) => page.inert = i !== current);
    dots.forEach((dot, i) => dot.setAttribute('aria-current', i === current));
  }

  root.querySelector('.next').addEventListener('click', () => show(current + 1));
  root.querySelector('.prev').addEventListener('click', () => show(current - 1));

  root.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current + 1);
    if (e.key === 'ArrowRight') show(current - 1);
  });

  // السحب باللمس
  let startX = null;
  const viewport = root.querySelector('.products-viewport');
  viewport.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
  viewport.addEventListener('touchend', e => {
    if (startX === null) return;
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) show(current + (diff > 0 ? 1 : -1));
    startX = null;
  });

  show(0);
})();
