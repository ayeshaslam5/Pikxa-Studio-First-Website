function showText(id) {
  let text = document.getElementById(id);

  if (text.style.display === "block") {
    text.style.display = "none";
  } else {
    text.style.display = "block";
  }
}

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
