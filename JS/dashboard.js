// Active nav highlight (future ready)
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// Example dynamic update (XP increase simulation)
const xpCard = document.querySelector(".stats .card h2");

setTimeout(() => {
  xpCard.textContent = "2,500";
}, 3000);
