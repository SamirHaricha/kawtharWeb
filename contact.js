// تمييز "اتصل بنا" في القائمة عند الوصول إلى أسفل الصفحة


const scrollTopBtn = document.getElementById("scrollTopBtn");

    // إظهار الزر عند التمرير للأسفل
    window.addEventListener("scroll", () => {
      if (window.scrollY > 250) {
        scrollTopBtn.classList.add("show");
      } else {
        scrollTopBtn.classList.remove("show");
      }
    });

    // الصعود السلس عند النقر
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });