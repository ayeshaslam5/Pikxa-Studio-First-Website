// Shows one client at a time

let currentId = "";   // remembers which client is open

// The order matches the keys 1 to 5
let ids = ["mustang", "media", "vision", "infotech", "ucc"];

function showClient(id) {
  let blocks = document.querySelectorAll(".client");
  let buttons = document.querySelectorAll(".chip");

  // Hide every client and un-highlight every button
  for (let i = 0; i < blocks.length; i++) {
    blocks[i].style.display = "none";
  }
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  // Clicking the open client again just closes it
  if (currentId === id) {
    currentId = "";
    return;
  }

  // Show the chosen client and highlight its button
  document.getElementById(id).style.display = "block";
  document.getElementById("btn-" + id).classList.add("active");
  currentId = id;
}

// Key press: 1 to 5 open a client, Esc closes it
document.onkeydown = function (event) {
  let number = Number(event.key);

  if (number >= 1 && number <= 5) {
    showClient(ids[number - 1]);
  }

  if (event.key === "Escape" && currentId !== "") {
    showClient(currentId);
  }
};