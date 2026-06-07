const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(
  "body,header section .content h1,.toggle,.sidebar,.secTitle,header section .content h3,header section .content .subtitle,header section .content p");

ball.addEventListener("click", () => {
  items.forEach((item) => {
    item.classList.toggle("active");
  });
  ball.classList.toggle("active");
});