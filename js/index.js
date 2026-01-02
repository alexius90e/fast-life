const eventDetailsSwiperEl = document.querySelector('.event-details .swiper');

if (eventDetailsSwiperEl) {
  const eventDetailsSwiper = new Swiper(eventDetailsSwiperEl, {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 24,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
}

const header = document.querySelector('.header');

if (header) {
  header.addEventListener('click', (event) => {
    const isLayout = event.target === event.currentTarget;
    const isBurger = event.target.classList.contains('header__burger-button');
    const isClose = event.target.classList.contains('header__menu-close');

    if (isBurger) {
      event.currentTarget.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    if (isLayout || isClose) {
      document.body.style.overflow = null;
      event.currentTarget.classList.remove('active');
    }
  });

  function checkBodyOverflow() {
    if (window.innerWidth > 1024) {
      document.body.style.overflow = null;
    } else {
      if (header.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = null;
      }
    }
  }

  checkBodyOverflow();

  window.addEventListener('resize', checkBodyOverflow);
}
