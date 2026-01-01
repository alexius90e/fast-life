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
