//Lấy phần tử DOM
let content = document.getElementById("content");
let btnHide = document.getElementById("hide");
let btnShow = document.getElementById("show");
// Sự kiện click nút Hide
btnHide.addEventListener("click", function () {
  content.style.display = "none";
});

// Sự kiện click nút Show
btnShow.addEventListener("click", function () {
  content.style.display = "block";
});
