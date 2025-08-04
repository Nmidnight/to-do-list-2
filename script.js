class TodoApp {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    this.currentTheme = localStorage.getItem("theme") || "light";

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.applyTheme();
    this.renderTasks();
    this.updateStats();

    if (this.tasks.length === 0) {
      this.addSampleTasks();
    }
  }

  setupEventListeners() {
    document.getElementById("themeToggle").addEventListener("click", () => {
      this.toggleTheme();
    });

    document.getElementById("addTaskBtn").addEventListener("click", () => {
      this.addTask();
    });

    document.getElementById("taskInput").addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.addTask();
      }
    });
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === "light" ? "dark" : "light";
    this.applyTheme();
    localStorage.setItem("theme", this.currentTheme);
  }

  applyTheme() {
    const body = document.body;
    const themeToggle = document.getElementById("themeToggle");
    const icon = themeToggle.querySelector("i");

    if (this.currentTheme === "dark") {
      body.classList.remove("light-theme");
      body.classList.add("dark-theme");
      icon.className = "fas fa-moon";
    } else {
      body.classList.remove("dark-theme");
      body.classList.add("light-theme");
      icon.className = "fas fa-sun";
    }
  }

  addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text) {
      const task = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      this.tasks.push(task);
      this.saveTasks();
      this.renderTasks();
      this.updateStats();

      input.value = "";
      input.focus();
    }
  }

  toggleTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.saveTasks();
      this.renderTasks();
      this.updateStats();
    }
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
    this.saveTasks();
    this.renderTasks();
    this.updateStats();
  }

  renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    this.tasks.forEach((task) => {
      const taskElement = this.createTaskElement(task);
      taskList.appendChild(taskElement);
    });
  }

  createTaskElement(task) {
    const taskItem = document.createElement("div");
    taskItem.className = "task-item";

    const checkbox = document.createElement("div");
    checkbox.className = `task-checkbox ${task.completed ? "completed" : ""}`;
    checkbox.innerHTML = '<i class="fas fa-check"></i>';
    checkbox.addEventListener("click", () => this.toggleTask(task.id));

    const taskText = document.createElement("span");
    taskText.className = `task-text ${task.completed ? "completed" : ""}`;
    taskText.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.setAttribute("type", "button");
    deleteBtn.setAttribute("aria-label", "Удалить задачу");
    deleteBtn.addEventListener("click", () => this.deleteTask(task.id));

    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskText);
    taskItem.appendChild(deleteBtn);

    return taskItem;
  }

  updateStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((t) => t.completed).length;
    const remaining = total - completed;

    document.getElementById(
      "progressText"
    ).textContent = `Выполнено: ${completed} из ${total}`;
    document.getElementById("totalTasks").textContent = `Всего задач: ${total}`;
    document.getElementById(
      "remainingTasks"
    ).textContent = `Осталось: ${remaining}`;
  }

  saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  addSampleTasks() {
    const sampleTasks = [
      { text: "Изучить React", completed: true },
      { text: "Создать todo приложение", completed: false },
      { text: "Добавить тёмную тему", completed: false },
    ];

    sampleTasks.forEach((sample, index) => {
      const task = {
        id: Date.now() + index,
        text: sample.text,
        completed: sample.completed,
        createdAt: new Date().toISOString(),
      };
      this.tasks.push(task);
    });

    this.saveTasks();
    this.renderTasks();
    this.updateStats();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new TodoApp();
});
