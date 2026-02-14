// Search Function
const searchInput = document.getElementById("searchUser");
const tableRows = document.querySelectorAll("#leaderboardTable tbody tr");

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();
  tableRows.forEach((row) => {
    const name = row.children[1].textContent.toLowerCase();
    row.style.display = name.includes(value) ? "" : "none";
  });
});

// Sort Function
const sortBtn = document.getElementById("sortBtn");
let sorted = false;

sortBtn.addEventListener("click", () => {
  const tbody = document.querySelector("#leaderboardTable tbody");
  const rows = Array.from(tbody.querySelectorAll("tr"));

  rows.sort((a, b) => {
    const xpA = parseInt(a.children[2].textContent);
    const xpB = parseInt(b.children[2].textContent);
    return sorted ? xpA - xpB : xpB - xpA;
  });

  sorted = !sorted;
  sortBtn.textContent = sorted ? "Sort by XP ⬆" : "Sort by XP ⬇";

  rows.forEach((row) => tbody.appendChild(row));
});
