// Habit Tracker Logic
const habitButtons = document.querySelectorAll(".habit-btn");
const streakCount = document.getElementById("streakCount");

let streak = 0;

habitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!button.classList.contains("completed")) {
      button.classList.add("completed");
      button.textContent = "Completed";
      streak++;
      streakCount.textContent = streak;
    }
  });
});

// Task Manager Logic
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
        <span>${taskText}</span>
        <div>
            <button class="complete-btn">✔</button>
            <button class="delete-btn">✖</button>
        </div>
    `;

  taskList.appendChild(li);
  taskInput.value = "";

  // Complete Task
  li.querySelector(".complete-btn").addEventListener("click", () => {
    li.querySelector("span").classList.toggle("task-done");
  });

  // Delete Task
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
  });
});
