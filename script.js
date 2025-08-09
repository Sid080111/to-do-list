const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const clearBtn = document.getElementById("clear-btn");

// Load tasks from localStorage on page load
window.onload = function() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToDOM(task.text, task.completed));
};

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  todoList.querySelectorAll("li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("line-through"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Create and add task to DOM
function addTaskToDOM(taskText, completed = false) {
  const li = document.createElement("li");
  li.className = "flex justify-between items-center bg-blue-100 rounded-md px-4 py-2 cursor-pointer";
  if (completed) li.classList.add("line-through", "opacity-50");

  const span = document.createElement("span");
  span.textContent = taskText;

  // Toggle completed on clicking task text
  span.addEventListener("click", () => {
    li.classList.toggle("line-through");
    li.classList.toggle("opacity-50");
    saveTasks();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition";

  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent toggling complete when clicking delete
    todoList.removeChild(li);
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);
  saveTasks();
}

// Add task from input
function addTask() {
  const task = input.value.trim();
  if (task === "") {
    alert("Please enter a task.");
    return;
  }
  addTaskToDOM(task);
  input.value = "";
}

// Event listeners
addBtn.addEventListener("click", addTask);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

clearBtn.addEventListener("click", () => {
  todoList.innerHTML = "";
  saveTasks();
});
