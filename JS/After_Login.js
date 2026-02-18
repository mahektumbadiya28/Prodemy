const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

/* =========================
   SCROLL REVEAL FOR CARDS & STATS
========================= */

const animatedElements = document.querySelectorAll(".card, .stat-box");

// Alternate left & right
animatedElements.forEach((el, index) => {
  if (index % 2 === 0) {
    el.classList.add("left");
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {

      entry.target.classList.add("show");
      observer.unobserve(entry.target);

    }
  });
}, {
  threshold: 0.2
});

animatedElements.forEach(el => {
  observer.observe(el);
});
