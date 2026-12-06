document.querySelector("form").addEventListener("submit", (data) => {
  data.preventDefault();
  addTask();
});

let inp = document.getElementById("inp");
let btn = document.getElementById("btn");
let ul = document.getElementById("lists");
let delBtn = document.getElementById("del");
let pop = document.querySelector(".popup");
let can = document.querySelector(".can");
let dele = document.querySelector(".dele");

let arr = JSON.parse(localStorage.getItem("value")) || [];

function local() {
  localStorage.setItem("value", JSON.stringify(arr));
}

function addTask() {
  let text = inp.value.trim();

  if (text !== "") {
    arr.push(text);
    inp.value = "";
    local();
    displayTask();
  } else {
    alert("⚠️ Please enter a task.");
  }
}

delBtn.addEventListener("click", function () {
  if (arr.length >= 1) {
    pop.style.display = "block";
  } else {
    alert("Please add at least one task first.");
  }
});

can.addEventListener("click", () => {
  pop.style.display = "none";
});

dele.addEventListener("click", function () {
  arr = [];
  local();
  pop.style.display = "none";
  displayTask();
});

function displayTask() {
  ul.innerHTML = "";

  arr.forEach((val, inx) => {
    let li = document.createElement("li");
    let deleteBtn = document.createElement("button");
    let updateBtn = document.createElement("button");
    let div = document.createElement("div");

    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("class", "delete");

    updateBtn.textContent = "Update";
    updateBtn.setAttribute("class", "update");

    deleteBtn.addEventListener("click", () => {
      arr.splice(inx, 1);
      local();
      displayTask();
    });

    updateBtn.addEventListener("click", () => {
      let ans = prompt("Update task", arr[inx]);

      if (ans !== null && ans.trim() !== "") {
        arr[inx] = ans.trim();
        local();
        displayTask();
      } else {
        alert("⚠️ Please enter a task.");
      }
    });

    li.textContent = `👉🏻 ${val}`;
    li.appendChild(div);
    div.append(deleteBtn);
    div.append(updateBtn);
    ul.appendChild(li);
  });
}

displayTask();
