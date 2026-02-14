document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".header__burger");
  const mobileMenu = document.querySelector(".header__mobile-menu");

  if (!burger || !mobileMenu) return;

  const toggleMenu = () => {
    const isActive = mobileMenu.classList.contains("active");
    mobileMenu.classList.toggle("active", !isActive);
    burger.classList.toggle("active", !isActive);
    burger.setAttribute("aria-expanded", !isActive);
  };

  // Открыть/закрыть по клику на бургер
  burger.addEventListener("click", toggleMenu);

  // Закрыть меню при клике на ссылку
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
      burger.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    });
  });
});

// баннер past client на разрешении 800px
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".clients-slider");
  if (!slider) return;

  const list = slider.querySelector(".slider-list");
  const items = slider.querySelectorAll(".slider-item");
  const prevBtn = slider.querySelector(".slider-btn--prev");
  const nextBtn = slider.querySelector(".slider-btn--next");

  const totalItems = items.length;
  const visibleItems = 3; // сколько видно
  let currentIndex = 0;

  // Функция для обновления позиции
  function updateSlider() {
    const offset = -(currentIndex * (100 / visibleItems));
    list.style.transform = `translateX(${offset}%)`;
  }

  // Следующий слайд
  function nextSlide() {
    currentIndex = (currentIndex + 1) % (totalItems - visibleItems + 1);
    updateSlider();
  }

  // Предыдущий слайд
  function prevSlide() {
    currentIndex =
      (currentIndex - 1 + (totalItems - visibleItems + 1)) %
      (totalItems - visibleItems + 1);
    updateSlider();
  }

  // Кнопки
  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);

  // Автопрокрутка
  let autoSlide = setInterval(nextSlide, 4000);

  // Остановить автопрокрутку при наведении
  slider.addEventListener("mouseenter", () => clearInterval(autoSlide));
  slider.addEventListener("mouseleave", () => {
    autoSlide = setInterval(nextSlide, 4000);
  });
});
