// Moves one carousel row sideways.
// id = which row, amount = how far (positive goes right, negative goes left)
function slide(id, amount) {
  let row = document.getElementById(id);
  row.scrollBy(amount, 0);
}