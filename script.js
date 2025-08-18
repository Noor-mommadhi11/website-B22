const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    createTask(taskText);
    taskInput.value = "";
  }
});

function createTask(text) {
  const taskItem = document.createElement("div");
  taskItem.className = "todo-item";

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = text;

  // Complete button
  const completeBtn = document.createElement("button");
  completeBtn.className = "btn btn-sm btn-success me-2";
  completeBtn.textContent = "✔";
  completeBtn.onclick = () => span.classList.toggle("completed");

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.className = "btn btn-sm btn-warning me-2";
editBtn.innerHTML = '<i class="bi bi-pencil-square"></i>';
  editBtn.onclick = () => {
    let newText = prompt("Edit task:", span.textContent);
    if (newText && newText.trim() !== "") {
      span.textContent = newText.trim();
    }
  };

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-sm btn-danger";
  deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
  deleteBtn.onclick = () => taskItem.remove();

  taskItem.appendChild(span);
  taskItem.appendChild(completeBtn);
  taskItem.appendChild(editBtn);
  taskItem.appendChild(deleteBtn);

  taskList.appendChild(taskItem);
}
