// GREETING + TIME
function updateTime() {
    const now = new Date();
    document.getElementById("dateTime").innerHTML = now.toLocaleString();

    const hour = now.getHours();
    let greet = "Hello";

    if (hour < 12) greet = "Good Morning";
    else if (hour < 18) greet = "Good Afternoon";
    else greet = "Good Evening";

    document.getElementById("greeting").innerHTML = greet;
}
setInterval(updateTime, 1000);

// TIMER
let time = 1500;
let timerInterval;

function updateTimer() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    document.getElementById("timer").innerHTML =
        `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function startTimer() {
    timerInterval = setInterval(() => {
        if (time > 0) {
            time--;
            updateTimer();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function resetTimer() {
    time = 1500;
    updateTimer();
}

// TODO LIST
function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value;

    if (!task) return;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    loadTasks();
}

function loadTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = task;

        li.onclick = () => {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            loadTasks();
        };

        list.appendChild(li);
    });
}

// QUICK LINKS
function addLink() {
    const name = document.getElementById("linkName").value;
    const url = document.getElementById("linkURL").value;

    if (!name || !url) return;

    let links = JSON.parse(localStorage.getItem("links")) || [];
    links.push({ name, url });

    localStorage.setItem("links", JSON.stringify(links));
    loadLinks();
}

function loadLinks() {
    const container = document.getElementById("links");
    container.innerHTML = "";

    let links = JSON.parse(localStorage.getItem("links")) || [];

    links.forEach(link => {
        const a = document.createElement("a");
        a.href = link.url;
        a.innerText = link.name;
        a.target = "_blank";
        container.appendChild(a);
        container.appendChild(document.createElement("br"));
    });
}

// INIT
updateTimer();
loadTasks();
loadLinks();