import { saveTasks, loadTasks } from './storage.js';
import { createTask, filterTasks, toggleTask, deleteTask } from './tasks.js';

// constants
const FILTERS = { ALL: "all", ACTIVE: "active", DONE: "done" };

const categoryColors = {
  Personal: { bg: "#e0e7ff", color: "#4f46e5" },
  Work:     { bg: "#fef3c7", color: "#d97706" },
  Shopping: { bg: "#d1fae5", color: "#059669" },
  Health:   { bg: "#fee2e2", color: "#dc2626" }
};

// state
let tasks = loadTasks();
let currentFilter = FILTERS.ALL;

// elements
const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const categorySelect = document.getElementById("category");
const dueDateInput = document.getElementById("due-date");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const emptyState = document.getElementById("empty-state");

// auto focus
taskInput.focus();

// add task
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = taskInput.value.trim();
  if (!text) return;

  const task = createTask(text, categorySelect.value, dueDateInput.value);
  tasks.push(task);
  saveTasks(tasks);
  render();

  taskInput.value = "";
  dueDateInput.value = "";
  taskInput.focus();
});

// filter buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn")
      .forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render();
  });
});

// render
function render() {
  const filtered = filterTasks(tasks, currentFilter);
  taskList.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.add("visible");
    emptyState.textContent = tasks.length === 0
      ? "No tasks yet — add one above!"
      : `No ${currentFilter} tasks!`;
  } else {
    emptyState.classList.remove("visible");
  }

  filtered.forEach(task => {
    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date();
    const colors = categoryColors[task.category] || categoryColors.Personal;

    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    li.innerHTML = `
      <input type="checkbox" ${task.done ? "checked" : ""}>
      <span class="task-text">${task.text}</span>
      <span class="task-category" style="background:${colors.bg};color:${colors.color}">
        ${task.category}
      </span>
      <span class="task-date ${isOverdue ? "overdue" : ""}">
        ${task.dueDate || "No date"}
      </span>
      <button class="delete-btn">✕</button>
    `;

    // toggle done
    li.querySelector("input").addEventListener("change", () => {
      tasks = toggleTask(tasks, task.id);
      saveTasks(tasks);
      render();
    });

    // delete
    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks = deleteTask(tasks, task.id);
      saveTasks(tasks);
      render();
    });

    taskList.appendChild(li);
  });

  // update count
  const completedCount = tasks.filter(t => t.done).length;
  taskCount.textContent = `${completedCount} of ${tasks.length} tasks complete`;
}

// init
render();