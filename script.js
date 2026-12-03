// Année automatique dans le pied de page
const footer = document.querySelector("footer");

if (footer) {
  footer.innerHTML = `
    <p>©️ ${new Date().getFullYear()} Firmin Tendeng — Portfolio professionnel</p>
  `;
}

// Animation légère à l'apparition des sections
const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach((section) => observer.observe(section));
}
