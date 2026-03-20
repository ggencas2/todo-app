const form = document.querySelector("form");

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const taskInput = document.querySelector("#task-input").value.trim();

  if (taskInput === "") {
    alert("Please enter a task.");
    return;
  }

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskInput;
  li.appendChild(span);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("deleteBtn");
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
  });

  li.appendChild(deleteBtn);

  li.addEventListener('click', function() {
    span.classList.toggle("done");
  });

  document.querySelector("#task-list").appendChild(li);
  document.querySelector("#task-input").value = "";
});