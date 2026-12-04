# AGENTS.md

Instructions for AI agents working in the AboutMe repository.

## Project

Personal about-me website built with plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.

## Commands

- No build, lint, typecheck, or test tooling is configured in this repository.
- To preview locally, open `docs/index.html` in a browser or serve the `docs/` folder (e.g. `python3 -m http.server`).

## Do

### File structure

- Keep HTML, CSS and JavaScript in separate files.
- HTML must be placed in `docs/index.html`, CSS in `docs/style.css`, and JavaScript in `docs/script.js`.

### Design

- Make the website responsive for desktop, tablet and mobile devices.
- Maintain a consistent design and visual style across all pages.
- Use the same nav block on every page.

### Code

- Write a short meaningful comment above each CSS section.
- Use American English spelling in visible text.
- Use all colors as CSS variables in `:root`.
- Use 2-space indentation, with block content indented to reflect code hierarchy.
- Use kebab-case class names (e.g. `nav-toggle-label`).
- No inline styles; all styling must be defined in `style.css`.

## Don't

- No inline styles.
- Do not hard-code colors outside CSS variables.

## Implementation notes

- The site is a single-page, anchor-based layout: nav links point to section ids (`#about`, `#skills`, `#hobbies`, `#contact`) defined in `docs/index.html`.
- Scroll spy: `docs/script.js` uses a 150px `sectionOffset`; the `scroll-margin-top` values in `docs/style.css` differ per breakpoint (120px desktop, 110px at ≤768px, 100px at ≤480px) — keep the two in sync.
- Mobile hamburger menu: implemented via a hidden checkbox (`#nav-toggle`) and a `<label>` placed before `<nav>`. The dropdown opens through `#nav-toggle:checked ~ nav` inside `@media (max-width: 768px)`. Opening is handled natively by the label; JavaScript closes the menu on nav link click, `Escape`, or when the viewport grows past the mobile breakpoint.

## References

- `CONVENTIONS.md` for the fuller conventions list.
- `PLAN.md` for feature plans and current status (mobile hamburger menu: complete).
