// Finds the popup parts on the page
let lightbox = document.getElementById("lightbox");
let bigBox = document.getElementById("big-box");

// Opens the popup with a copy of the design that was clicked
function openBox(item) {
  bigBox.innerHTML = item.innerHTML;
  lightbox.style.display = "flex";
}

// Closes the popup
function closeBox() {
  lightbox.style.display = "none";
}

// Makes every design box clickable
let items = document.querySelectorAll(".item");

for (let i = 0; i < items.length; i++) {
  items[i].onclick = function () {
    openBox(items[i]);
  };
}

// Key press: Esc closes the popup
document.onkeydown = function (event) {
  if (event.key === "Escape") {
    closeBox();
  }
};