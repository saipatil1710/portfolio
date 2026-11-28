// =========================================================
// Sai Deepak Patil - Portfolio
// Small, beginner-friendly script. No libraries needed.
// =========================================================

// ---------- 1. Mobile menu (hamburger button) ----------
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

navToggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after tapping a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Close the menu with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// ---------- 2. Highlight the current section in the navigation ----------
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

function updateActiveLink() {
  // A section counts as "current" once its top passes this line
  const line = window.scrollY + 120;
  let currentId = sections[0].id;

  sections.forEach((section) => {
    if (section.offsetTop <= line) currentId = section.id;
  });

  // At the very bottom of the page, highlight the last section
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    currentId = sections[sections.length - 1].id;
  }

  navAnchors.forEach((anchor) => {
    anchor.classList.toggle("active", anchor.getAttribute("href") === "#" + currentId);
  });
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("resize", updateActiveLink);
updateActiveLink();

// ---------- 3. Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
