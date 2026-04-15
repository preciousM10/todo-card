// SELECT ELEMENTS
const checkbox = document.getElementById("complete");
const title = document.querySelector(".todo-title");
const status = document.querySelector(".todo-status");
const timeRemaining = document.querySelector('[data-testid="test-todo-time-remaining"]');

// CHECKBOX FUNCTIONALITY
checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    title.classList.add("completed");
    status.textContent = "Done";
  } else {
    title.classList.remove("completed");
    status.textContent = "Pending";
  }
});

// TIME CALCULATION
const dueDate = new Date("2026-02-18T18:00:00");

function updateTime() {
  const now = new Date();
  const diff = dueDate - now;

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (diff > 0) {
    if (days > 0) {
      timeRemaining.textContent = `Due in ${days} day${days > 1 ? "s" : ""}`;
    } else if (hours > 0) {
      timeRemaining.textContent = `Due in ${hours} hour${hours > 1 ? "s" : ""}`;
    } else if (minutes > 0) {
      timeRemaining.textContent = `Due in ${minutes} minute${minutes > 1 ? "s" : ""}`;
    } else {
      timeRemaining.textContent = "Due now!";
    }
  } else {
    const overdueHours = Math.abs(hours);
    timeRemaining.textContent = `Overdue by ${overdueHours} hour${overdueHours > 1 ? "s" : ""}`;
  }
}

// RUN ON LOAD
updateTime();

// OPTIONAL: UPDATE EVERY 60 SECONDS
setInterval(updateTime, 60000);

// BUTTON ACTIONS (dummy)
document.querySelector('[data-testid="test-todo-edit-button"]')
  .addEventListener("click", () => {
    console.log("Edit clicked");
  });

document.querySelector('[data-testid="test-todo-delete-button"]')
  .addEventListener("click", () => {
    alert("Delete clicked");
  });