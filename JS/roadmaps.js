const tabButtons = document.querySelectorAll(".tab-btn");
const cards = document.querySelectorAll(".roadmap-card");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const tab = btn.dataset.tab;

    cards.forEach((card) => {
      if (tab === "all") {
        card.style.display = "flex";
      } else if (tab === "my" && card.dataset.status === "my") {
        card.style.display = "flex";
      } else if (tab === "completed" && card.dataset.status === "completed") {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});
