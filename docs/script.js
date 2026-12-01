// Scroll Spy
// Highlights the nav link of the section currently in view while scrolling

const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));

const sections = navLinks
  .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
  .filter(Boolean);

// Offset to account for the sticky header height
const sectionOffset = 150;

function setActiveLink(id) {
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
  });
}

function handleScroll() {
  const scrollPosition = window.scrollY + sectionOffset;
  let currentSection = sections[0].id;

  for (const section of sections) {
    if (section.getBoundingClientRect().top + window.scrollY <= scrollPosition) {
      currentSection = section.id;
    }
  }

  setActiveLink(currentSection);
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();
