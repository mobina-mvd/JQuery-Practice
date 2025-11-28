$(document).ready(function () {
  const navbar = $(".navbar");

  $(window).scroll(function () {
    if ($(this).scrollTop() > 500) {
      navbar.addClass("fixed-top");
    } else {
      navbar.removeClass("fixed-top");
    }
  });
});
