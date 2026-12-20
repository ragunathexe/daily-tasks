
// 1. DOM Elements
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const todoForm = document.getElementById("todo-form");
const todosList = document.getElementById("todos-list");
const itemsLeft = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById("clear-completed");
const emptyState = document.getElementById("empty-state");
const dateElement = document.getElementById("date");
const filters = document.querySelectorAll(".filter");
const taskSummary = document.getElementById("task-summary");

// 2. Application Data
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// 3. Display Current Date
dateElement.textContent = new Date().toLocaleDateString(
    "en-IN",
    {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }
);

// 4. Save Tasks to LocalStorage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// 5. Add New Task
function addTask(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    todos.push(newTodo);

    saveTodos();
    renderTodos();

    taskInput.value = "";
    taskInput.focus();
}

// 6. Display Tasks
function renderTodos() {
    todosList.innerHTML = "";

    const filteredTodos = todos.filter(todo => {
        if (currentFilter === "active") {
            return !todo.completed;
        }

        if (currentFilter === "completed") {
            return todo.completed;
        }

        return true;
    });

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");

        li.className = "todo-item";
        if (todo.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.setAttribute("aria-label", "Mark task completed");

        checkbox.addEventListener("change", () => {
            toggleTask(todo.id);
        });

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = todo.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "✕";
        deleteBtn.setAttribute("aria-label", "Delete task");

        deleteBtn.addEventListener("click", () => {
            deleteTask(todo.id);
        });

        li.append(checkbox, span, deleteBtn);
        todosList.appendChild(li);
    });

    // Update Pending Task Count
    const pendingCount = todos.filter(
        todo => !todo.completed
    ).length;

    itemsLeft.textContent = `${pendingCount} tasks left`;

    // Empty State
    emptyState.style.display =
        filteredTodos.length === 0 ? "block" : "none";

    // Task Summary
    const completedCount = todos.filter(
        todo => todo.completed
    ).length;

    taskSummary.textContent =
        `${completedCount} of ${todos.length} completed`;
}

// 7. Complete or Uncomplete Task
function toggleTask(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return {
                ...todo,
                completed: !todo.completed
            };
        }

        return todo;
    });

    saveTodos();
    renderTodos();
}

// 8. Delete Task
function deleteTask(id) {
    todos = todos.filter(todo => todo.id !== id);

    saveTodos();
    renderTodos();
}

// 9. Filter Tasks
filters.forEach(filter => {
    filter.addEventListener("click", () => {
        currentFilter = filter.dataset.filter;

        filters.forEach(button => {
            button.classList.remove("active");
        });

        filter.classList.add("active");

        renderTodos();
    });
});

// 10. Clear Completed Tasks
clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter(todo => !todo.completed);

    saveTodos();
    renderTodos();
});

// 11. Event Listener for Adding Tasks
todoForm.addEventListener("submit", addTask);

// 12. Initial Display
renderTodos();
// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);

// Update icon
function updateThemeIcon() {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    themeToggle.textContent =
        currentTheme === "dark" ? "☀️" : "🌙";
}

updateThemeIcon();

// Switch theme
themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("theme", newTheme);

    updateThemeIcon();
});