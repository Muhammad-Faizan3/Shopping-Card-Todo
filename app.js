let userInput = document.getElementById("user-input");
let massage = document.getElementById("massage");
let ulEl = document.getElementById("list");
let but = document.getElementById("main");
let editingSpan = null;

function addSave() {
  if (userInput.value.trim() === "") {
    massage.textContent = "Input is empty!";
    return;
  }
  massage.textContent = "";

  if (but.textContent === "Add") {
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = userInput.value;
    li.appendChild(span);

    let delBut = document.createElement("button");
    delBut.textContent = "Delete";
    delBut.className = "delete-btn";
    delBut.onclick = () => ulEl.removeChild(li);
    li.appendChild(delBut);

    let editBut = document.createElement("button");
    editBut.textContent = "Edit";
    editBut.className = "edit-btn";
    editBut.onclick = () => {
      editingSpan = span;
      userInput.value = span.textContent;
      but.textContent = "Save";
    };
    li.appendChild(editBut);

    ulEl.appendChild(li);
    userInput.value = "";
  } else {
    editingSpan.textContent = userInput.value;
    but.textContent = "Add";
    editingSpan = null;
    userInput.value = "";
  }
}
