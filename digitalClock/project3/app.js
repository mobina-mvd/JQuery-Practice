$(document).ready(function () {
  function getTime() {
    let time = new Date();
    let hours = time.getHours() < 12 ? time.getHours() : time.getHours() - 12;
    let min =
      time.getMinutes() < 10 ? "0" + time.getMinutes() : time.getMinutes();
    let sec =
      time.getSeconds() < 10 ? "0" + time.getSeconds() : time.getSeconds();
    let amPm = time.getHours() > 12 ? "PM" : "AM";

    $(".hour").html(hours < 10 ? "0" + hours : hours);
    $(".min").html(": " + min);
    $(".sec").html(": " + sec);
    $(".amPm").html(": " + amPm);
  }
  window.setInterval(getTime, 1000);
});
