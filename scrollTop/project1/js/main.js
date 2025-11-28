$(document).ready(function () {
  const scrollTop = $(".scroll-top");

  scrollTop.hide();

  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
      scrollTop.show(500);
    } else {
      scrollTop.hide(500);
    }
  });

  scrollTop.click(function () {
    $("html").animate({ scrollTop: 0 }, 500);
  });
});
