// Smooth scrolling for in-page navigation
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Simple skill category filter
  const filterButtons = document.querySelectorAll(".skill-filter");
  const skillCards = document.querySelectorAll(".skill-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.getAttribute("data-skill-filter") || "all";

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      skillCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-skill-category");
        if (!cardCategory || category === "all" || cardCategory === category) {
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
          card.style.pointerEvents = "auto";
        } else {
          card.style.opacity = "0.25";
          card.style.transform = "translateY(4px)";
          card.style.pointerEvents = "none";
        }
      });
    });
  });

  // A tiny console easter egg for git nerds
  // eslint-disable-next-line no-console
  console.info(
    "git log --oneline: main is where the portfolio ships; master just keeps the history tidy."
  );
});

