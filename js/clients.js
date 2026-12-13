
let currentId = "";   

let ids = ["mustang", "media", "vision", "infotech", "ucc"];

function showClient(id) {
  let blocks = document.querySelectorAll(".client");
  let buttons = document.querySelectorAll(".chip");

  for (let i = 0; i < blocks.length; i++) {
    blocks[i].style.display = "none";
  }
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  if (currentId === id) {
    currentId = "";
    return;
  }

  document.getElementById(id).style.display = "block";
  document.getElementById("btn-" + id).classList.add("active");
  currentId = id;
}

document.onkeydown = function (event) {
  let number = Number(event.key);

  if (number >= 1 && number <= 5) {
    showClient(ids[number - 1]);
  }

  if (event.key === "Escape" && currentId !== "") {
    showClient(currentId);
  }
};
