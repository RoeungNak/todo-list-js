const container = document.querySelector(".container");
const countTask = document.querySelector(".count-task");

document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.querySelector(".add");
  const ul = document.createElement("ul");
  ul.className = "list-container";
  container.insertBefore(ul, countTask);
  addBtn.addEventListener("click", addTask);
  ul.addEventListener("click", handleTask);
  showTaskCount();
  displayData();
});

const addTask = (event) => {
  event.preventDefault();
  const input = document.querySelector(".input");
  const ul = document.querySelector(".list-container");
  const li = document.createElement("li");
  const newTask = input.value.trim();
  if (!newTask) {
    alert("Add task!");
    return;
  }
  li.innerHTML = `${input.value}<i class="fa-solid fa-circle-xmark"></i></li>`;
  ul.appendChild(li);
  input.value = "";
  showTaskCount();
  handleData();
};
const handleTask = (event) => {
  if (event.target.tagName == "I") {
    event.target.parentElement.remove();
    showTaskCount();
    handleData();
  }
  if (event.target.tagName == "LI") {
    event.target.classList.toggle("completed");
    handleData();
    handleData();
  }
};

const clearAllTasks = () => {
  const ul = document.querySelector(".list-container");
  ul.innerHTML = "";
  showTaskCount();
  handleData();
};

const showTaskCount = () => {
  const takCounts = document.querySelector(".list-container").childElementCount;
  const verb = takCounts > 1 ? "are" : "is";
  const counts = takCounts > 0 ? takCounts : "no such";
  const siglePlural = takCounts > 1 ? "s" : "";
  countTask.textContent = `There ${verb} ${counts} task${siglePlural}`;
};

const handleData = () => {
  const ul = document.querySelector(".list-container");
  localStorage.setItem("data", ul.innerHTML);
};

const displayData = () => {
  const ul = document.querySelector(".list-container");
  ul.innerHTML = localStorage.getItem("data");
};
