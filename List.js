let list = document.getElementById("list");
window.onload = loadTasks;

function addTask() {
  let t = document.getElementById("task").value;
  let d = document.getElementById("date").value;
  let c = document.getElementById("category").value;

  if (t === "") {
    alert("Enter task");
    return;
  }

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: t, category: c, date: d, done: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));

  document.getElementById("task").value = "";
  loadTasks();
}

function loadTasks(filter = "All") {
  list.innerHTML = "";
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  let showTasks = tasks.filter(task => {
    if (filter === "Completed") return task.done;
    if (filter === "All") return true;
    return task.category === filter;
  });

  showTasks.forEach((task, index) => {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerHTML = `${task.text}<br><small>${task.category} | ${task.date || "No date"}</small>`;
    if (task.done) span.classList.add("completed");
    span.onclick = () => toggleTask(index);

    let btnBox = document.createElement("div");

    let editBtn = document.createElement("button");
    editBtn.innerText = "✏️";
    editBtn.onclick = () => editTask(index);

    let delBtn = document.createElement("button");
    delBtn.innerText = "❌";
    delBtn.onclick = () => deleteTask(index);

    btnBox.append(editBtn, delBtn);
    li.append(span, btnBox);
    list.appendChild(li);
  });

  updateProgress();
}

function toggleTask(i) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks[i].done = !tasks[i].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function deleteTask(i) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks.splice(i, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function editTask(i) {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  let newText = prompt("Edit task", tasks[i].text);
  if (newText) tasks[i].text = newText;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function updateProgress() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  if (tasks.length === 0) return;

  let completed = tasks.filter(t => t.done).length;
  let percent = Math.round((completed / tasks.length) * 100);

  document.getElementById("bar").style.width = percent + "%";
  document.getElementById("percent").innerText = percent + "% Completed";
}

function searchTask(value) {
  let items = document.querySelectorAll("li");
  items.forEach(li => {
    li.style.display = li.innerText.toLowerCase().includes(value.toLowerCase()) ? "" : "none";
  });
}

function filterTask(type) {
  loadTasks(type);
}

function toggleDark() {
  document.body.classList.toggle("dark");
}
