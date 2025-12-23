let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* ============================
   SIMPAN TASK BARU
=============================== */
function saveTask() {
    let title = document.getElementById("title").value;
    let notes = document.getElementById("notes").value;
    let date = document.getElementById("date").value;

    if (title.trim() === "") {
        alert("Title cannot be empty!");
        return;
    }

    tasks.push({
        id: Date.now(),
        title,
        notes,
        date,
        done: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    window.location.href = "home.html";
}

/* ============================
   FILTER TABS
=============================== */
function filterTasks(type) {
    document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));

    if (type === "all") document.querySelector(".tab:nth-child(1)").classList.add("active");
    if (type === "today") document.querySelector(".tab:nth-child(2)").classList.add("active");
    if (type === "done") document.querySelector(".tab:nth-child(3)").classList.add("active");

    renderTasks(type);
}

/* ============================
   TAMPILKAN TASK
=============================== */
function renderTasks(filter = "all") {
    let taskList = document.getElementById("taskList");
    if (!taskList) return;

    taskList.innerHTML = "";

    let today = new Date().toISOString().split("T")[0];

    let filtered = tasks.filter(t => {
        if (filter === "today") return t.date === today && !t.done;
        if (filter === "done") return t.done === true;
        return true;
    });

    if (filtered.length === 0) {
        taskList.innerHTML = `<p style="text-align:center;color:#777;">No tasks</p>`;
        return;
    }

    filtered.forEach(task => {
        let div = document.createElement("div");
        div.className = "task-item";

        div.innerHTML = `
            <div>
                <b>${task.title}</b><br>
                <small>${task.date || "No deadline"}</small>
            </div>

            <div>
                ${
                    task.done
                    ? `<span style="color:green;font-weight:600;">DONE</span>`
                    : `<button class="doneBtn" onclick="markDone(${task.id})">✔</button>`
                }
                <button class="deleteBtn" onclick="deleteTask(${task.id})">🗑</button>
            </div>
        `;

        taskList.appendChild(div);
    });
}

/* ============================
   MARK DONE
=============================== */
function markDone(id) {
    tasks = tasks.map(t => {
        if (t.id === id) t.done = true;
        return t;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks("all");
}

/* ============================
   DELETE TASK
=============================== */
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks("all");
}

/* ============================
   LOAD DATA AWAL
=============================== */
window.onload = () => {
    renderTasks("all");
};
