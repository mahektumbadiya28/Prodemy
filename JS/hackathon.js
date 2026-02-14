// Filter buttons
const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const type = btn.dataset.type;

    cards.forEach((card) => {
      if (type === "all" || card.dataset.type === type) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Search
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();

  cards.forEach((card) => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(value) ? "flex" : "none";
  });
});
