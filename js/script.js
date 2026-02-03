var swiper = new Swiper(".mySwiper-1", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  }

});

var swiper = new Swiper(".mySwiper-2", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
  loopFillGroupWithBlank: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    520: {
      slidesPerView: 2,
    },
    950: {
      slidesPerView: 3,
    }
  }

});

let tabInputs = document.querySelectorAll(".tabInput");

tabInputs.forEach(function(input) {
    input.addEventListener('change', function() {
        let id = input.ariaValueMax;
        let thisSwiper = document.getElementById('swiper' + id);
        thisSwiper.swiper.update();
    });
});

/* Sticky header + cambio de color al hacer scroll
   Añade/remueve la clase `menu--scrolled` en el elemento `.menu`.
   Esto provoca la transición definida en CSS. */
(function() {
  // Esperar al DOM por seguridad
  function initStickyMenu() {
    var menu = document.querySelector('.menu');
    if (!menu) return;

    var SCROLL_THRESHOLD = 20; // px antes de activar el estilo "scrolled"

    function onScroll() {
      if (window.scrollY > SCROLL_THRESHOLD) {
        menu.classList.add('menu--scrolled');
      } else {
        menu.classList.remove('menu--scrolled');
      }
    }

    // Usar passive para mejor rendimiento
    window.addEventListener('scroll', onScroll, { passive: true });
    // Ejecutar una vez para establecer estado inicial
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStickyMenu);
  } else {
    initStickyMenu();
  }

})();
