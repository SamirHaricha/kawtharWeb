const header = document.getElementById('siteHeader');
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
const links = nav.querySelectorAll('a');

// فتح وإغلاق قائمة الهاتف
function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
}

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

document.addEventListener('click', e => {
  if (!header.contains(e.target)) setMenu(false);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false);
});

// تمييز الرابط المختار
function setActive(id) {
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
}

links.forEach(a => a.addEventListener('click', () => {
  setActive(a.getAttribute('href').slice(1));
  setMenu(false);
}));

// ظل عند التمرير + تمييز القسم الظاهر
function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 10);

  let current = null;
  links.forEach(a => {
    const section = document.querySelector(a.getAttribute('href'));
    if (section && section.getBoundingClientRect().top <= header.offsetHeight + 40) {
      current = section.id;
    }
  });
  if (current) setActive(current);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== تغيير صورة المسجد كل ثانية =====
// ضع هنا أسماء صورك (يمكنك إضافة أي عدد)
const images = [
  'images/mosque-1.jpg',
  'images/mosque-2.jpg',
  'images/mosque-3.jpg',
  'images/mosque-4.jpg'
];
const INTERVAL = 1000; // بالميلي ثانية

const slider = document.getElementById('slider');

// الصورة الأولى موجودة في HTML، ونضيف البقية
const slides = [slider.querySelector('.slide')];
images.slice(1).forEach(src => {
  const img = new Image();
  img.src = src;
  img.alt = '';
  img.className = 'slide';
  slider.appendChild(img);
  slides.push(img);
});

let index = 0;
setInterval(() => {
  const next = (index + 1) % slides.length;
  // ننتظر حتى تكتمل الصورة التالية قبل عرضها
  if (!slides[next].complete || !slides[next].naturalWidth) return;
  slides[index].classList.remove('active');
  slides[next].classList.add('active');
  index = next;
}, INTERVAL);



const projectsData = [
      {
        img: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=900&q=80",
        title: "مسجد النور - وهران",
        desc: "سجاد صوف تركي فاخر"
      },
      {
        img: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=900&q=80",
        title: "مسجد الجزائر الأعظم",
        desc: "تفريش القاعة الرئيسية"
      },
      {
        img: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=900&q=80",
        title: "المسجد العتيق - سطيف",
        desc: "تجهيز كامل للمصلى"
      },
      {
        img: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=900&q=80",
        title: "مسجد الفتح - قسنطينة",
        desc: "سجاد عالي الكثافة"
      }
    ];

    let activeIndex = 1; // يبدأ بمسجد الجزائر الأعظم في الوسط
    let autoSlideTimer;

    function updateCards() {
      const total = projectsData.length;

      // في الاتجاه العربي RTL: اليمين (السابق)، الوسط (الرئيسي)، اليسار (التالي)
      const rightIndex = (activeIndex - 1 + total) % total;
      const centerIndex = activeIndex % total;
      const leftIndex = (activeIndex + 1) % total;

      fillCard("cardRight", projectsData[rightIndex]);
      fillCard("cardCenter", projectsData[centerIndex]);
      fillCard("cardLeft", projectsData[leftIndex]);
    }

    function fillCard(cardId, item) {
      const card = document.getElementById(cardId);
      card.querySelector("img").src = item.img;
      card.querySelector("h3").textContent = item.title;
      card.querySelector("p").textContent = item.desc;
    }

    function moveNext() {
      // تنتقل الصورة اليسرى لتصبح هي الوسطى الرئيسية
      activeIndex = (activeIndex + 1) % projectsData.length;
      updateCards();
    }

    function movePrev() {
      activeIndex = (activeIndex - 1 + projectsData.length) % projectsData.length;
      updateCards();
    }

    function startTimer() {
      // التبديل التلقائي كل ثانية واحدة (1000ms)
      autoSlideTimer = setInterval(moveNext, 1500);
    }

    function stopTimer() {
      clearInterval(autoSlideTimer);
    }

    // أزرار التحكم اليدوي
    document.getElementById("nextBtn").addEventListener("click", () => {
      stopTimer();
      moveNext();
      startTimer();
    });

    document.getElementById("prevBtn").addEventListener("click", () => {
      stopTimer();
      movePrev();
      startTimer();
    });

    // إيقاف الحركة مؤقتاً عند مرور المؤشر فوق البطاقات
    const container = document.getElementById("cardsContainer");
    container.addEventListener("mouseenter", stopTimer);
    container.addEventListener("mouseleave", startTimer);

    // تشغيل العرض
    updateCards();
    startTimer();









