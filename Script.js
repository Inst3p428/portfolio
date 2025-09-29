// Smooth scroll is handled via CSS scroll-behavior,
// but here we add active highlighting to navbar links.
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section, header, footer");
  const navLinks = document.querySelectorAll(".nav-links li a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 80;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
});
