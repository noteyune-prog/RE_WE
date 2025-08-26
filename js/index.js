$(function () {
  $('.main-menu > li').hover(
    function () {
      const text = $(this).find('a').text().trim();
      const $main = $('.main');

      switch (text) {
        case '도서':
          $main.css('background-color', '#fff87a');
          break;
        case '키즈':
          $main.css('background-color', '#a0ebd3');
          break;
        case '웹툰':
          $main.css('background-color', '#a6c8ff');
          break;
        case '웹소설':
          $main.css('background-color', '#dab6ff');
          break;
      }
    },
    function () {
      $('.main').css('background-color', 'transparent');
    }
  );
  const swiper = new Swiper('.mySwiper', {
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  slidesPerView: 1.5,
  centeredSlides: true,

  spaceBetween: 30
});

});


