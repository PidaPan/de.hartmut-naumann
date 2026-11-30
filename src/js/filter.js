// Filter für die Publikationen (Alle / Noten / CDs / Bücher / Texte)
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const wahl = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b === btn))
    );
    document.querySelectorAll("[data-kategorie]").forEach((el) => {
      el.hidden = wahl !== "Alle" && el.dataset.kategorie !== wahl;
    });
  });
});
