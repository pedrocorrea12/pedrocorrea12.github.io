// Filtro de projetos por área
(function () {
  var chips = document.querySelectorAll(".chip");
  var rows = document.querySelectorAll(".project[data-area]");
  if (!chips.length) return;

  function apply(area) {
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.filter === area)); });
    rows.forEach(function (r) { r.hidden = !(area === "todos" || r.dataset.area.split(" ").indexOf(area) > -1); });
  }
  chips.forEach(function (c) { c.addEventListener("click", function () { apply(c.dataset.filter); }); });

  // Clicar numa área leva aos projetos já filtrados
  document.querySelectorAll(".area[data-filter]").forEach(function (a) {
    a.addEventListener("click", function () {
      apply(a.dataset.filter);
      document.getElementById("projetos").scrollIntoView({ behavior: "smooth" });
    });
  });
})();
