const STORAGE_KEY = "basic_todo_items";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");

let todos = loadTodos();
render();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({
    id: crypto.randomUUID(),
    text,
    done: false,
  });

  input.value = "";
  saveAndRender();
});

list.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  if (target.matches(".delete-btn")) {
    const id = target.getAttribute("data-id");
    todos = todos.filter((todo) => todo.id !== id);
    saveAndRender();
  }
});

list.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  if (!target.matches(".toggle")) return;

  const id = target.getAttribute("data-id");
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, done: target.checked } : todo
  );
  saveAndRender();
});

function render() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = `todo-item${todo.done ? " completed" : ""}`;

    item.innerHTML = `
      <input class="toggle" data-id="${todo.id}" type="checkbox" ${todo.done ? "checked" : ""} aria-label="Mark task complete" />
      <label>${escapeHtml(todo.text)}</label>
      <button class="delete-btn" data-id="${todo.id}" aria-label="Delete task">Delete</button>
    `;

    list.appendChild(item);
  });

  emptyState.classList.toggle("hidden", todos.length > 0);
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  render();
}

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
