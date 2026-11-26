// Highlight the current section.
const links = [...document.querySelectorAll("nav a")];
const sections = links.map((link) => document.querySelector(link.hash));

function updateNav() {
  const offset = document.querySelector(".header").offsetHeight + 25;
  let current = sections[0];

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) {
      current = section;
    }
  }

  if (
    window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 3 &&
    window.scrollY > 0
  ) {
    current = sections.at(-1);
  }

  links.forEach((link) =>
    link.hash === "#" + current.id
      ? link.setAttribute("aria-current", "location")
      : link.removeAttribute("aria-current"),
  );
}

window.addEventListener("scroll", updateNav, { passive: true });
window.addEventListener("resize", updateNav);

updateNav();
