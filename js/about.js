// Shows or hides the details inside one card
function showText(id) {
  let text = document.getElementById(id);

  if (text.style.display === "block") {
    text.style.display = "none";
  } else {
    text.style.display = "block";
  }
}

// Key press: 1, 2 or 3 opens the matching card
document.onkeydown = function (event) {
  if (event.key === "1") {
    showText("text1");
  }
  if (event.key === "2") {
    showText("text2");
  }
  if (event.key === "3") {
    showText("text3");
  }
};