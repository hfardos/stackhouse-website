const buttons = document.querySelectorAll(".filters button");
const items = document.querySelectorAll(".item");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    // active button styling
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    items.forEach(item => {
      const type = item.dataset.type;

      if (filter === "all" || filter === type) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });
});