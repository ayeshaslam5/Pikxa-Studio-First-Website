let lightbox = document.getElementById("lightbox");
let bigBox = document.getElementById("big-box");

function openBox(item) {
  bigBox.innerHTML = item.innerHTML;
  lightbox.style.display = "flex";
}

function closeBox() {
  lightbox.style.display = "none";
}

let items = document.querySelectorAll(".item");

for (let i = 0; i < items.length; i++) {
  items[i].onclick = function () {
    openBox(items[i]);
  };
}

document.onkeydown = function (event) {
  if (event.key === "Escape") {
    closeBox();
  }
};
