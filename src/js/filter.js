// Filter für das Gesamtverzeichnis (Alle / Tonträger / Noten / Bücher / Texte)
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const wahl = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b === btn))
    );
    document.querySelectorAll("[data-gruppe]").forEach((row) => {
      row.hidden = wahl !== "Alle" && row.dataset.gruppe !== wahl;
    });
  });
});
