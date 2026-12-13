// Back to top button: scrolls the page to the very top
function goTop() {
  window.scrollTo(0, 0);
}

// Footer: shows the current year automatically
document.getElementById("year").textContent = new Date().getFullYear();
