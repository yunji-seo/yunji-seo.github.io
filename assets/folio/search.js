const query = document.querySelector("#query");
const results = Array.from(document.querySelectorAll("#matches li"), (row) => ({
  row,
  text: (row.textContent + " " + row.dataset.keywords).toLowerCase(),
}));
function filterResults() {
  const words = query.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  for (const { row, text } of results) {
    row.hidden = !words.every((word) => text.includes(word));
    if (!row.hidden) count++;
  }
  document.querySelector("#count").textContent = count === 1 ? "1 result" : count + " results";
}
query.addEventListener("input", filterResults);
filterResults();
