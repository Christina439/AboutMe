# PLAN: Mobile Hamburger Menu

## Goal
Replace the wrapping nav behavior with a proper hamburger toggle for small screens.

## Steps

1. **HTML** (`docs/index.html`)
   1.1. Add a hidden checkbox input with id `nav-toggle` and a `<label>` styled as a hamburger (three `<span>` bars) before the `<nav>` element.
   1.2. Keep the existing nav links (About, Skills, Hobbies, Contact) pointing to the same `#section` anchors.

2. **CSS** (`docs/style.css`)
   2.1. Hide the hamburger label by default (`display: none`), and hide the checkbox input itself (`#nav-toggle { display: none; }`) so the native checkbox box with checkmark no longer renders; the label keeps the toggle functional.
   2.2. Inside `@media (max-width: 768px)`, show the label as a hamburger and hide the default nav.
   2.3. When the checkbox is checked (`#nav-toggle:checked ~ nav`), display the nav as a dropdown panel (column layout, full width, `var(--color-header-bg)` background, shadow, padding).
   2.4. Style the hamburger bars (three spans → → →) with the existing green color variables.
   2.5. Keep the desktop nav unchanged.

3. **CSS Animation**
   3.1. Add a slide-down animation for the dropdown panel: from `transform: translateY(-12px); opacity: 0` to `transform: translateY(0); opacity: 1`.
   3.2. Use a smooth transition (~0.3s ease), triggered when the checkbox is checked.

4. **JavaScript** (`docs/script.js`)
   4.1. Listen to the `#nav-toggle` change event (label handles opening natively; JS handles closing).
   4.2. Close the menu when a nav link is clicked.
   4.3. Close on the `Escape` key press.
   4.4. Close if the viewport grows past the mobile breakpoint.

5. **Conventions**
   5.1. Short comment above the new CSS section.
   5.2. Colors only via existing CSS variables — no hard-coded colors.
   5.3. 2-space indentation, block content indented to reflect hierarchy.
   5.4. Kebab-case class names (e.g., `nav-toggle`, `nav-toggle-label`).
   5.5. American English in visible text (e.g., "Open menu").

## Status
- **Step 1 (HTML): Completed** — the hidden checkbox `#nav-toggle` and the hamburger `<label>` were added before the `<nav>` in `docs/index.html`. The nav links were left unchanged and still point to the same section anchors.
- **Step 2 (CSS): Completed** — hid the hamburger label by default (`display: none`), hid the checkbox input via `#nav-toggle { display: none; }` so the native checkbox box with checkmark no longer renders, added mobile-breakpoint styles in `@media (max-width: 768px)` to show the label as a hamburger and hide the default nav, styled the bars with `--color-primary`, and set up the dropdown panel via `#nav-toggle:checked ~ nav` (column layout, full width, header background, shadow, padding). Desktop nav was left unchanged.
- **Step 3 (CSS Animation): Completed** — added the `slideDown` keyframes (from `transform: translateY(-12px); opacity: 0` to `transform: translateY(0); opacity: 1`) and applied `animation: slideDown 0.3s ease` to the open-menu dropdown via `#nav-toggle:checked ~ nav`. Desktop nav was left unchanged.
- **Step 4 (JavaScript): Completed** — added the `#nav-toggle` change listener, nav link click closing, Escape key closing, and resize-to-desktop closing. Opening remains handled natively via the label toggling the checkbox.
- **Step 5 (Conventions): Completed** — new CSS section has a short comment (`/* Mobile Hamburger Menu */`), colors use CSS variables only, 2-space indentation applied, kebab-case class names used (`nav-toggle`, `nav-toggle-label`), and visible text is American English. All steps of the plan are now complete.
- **Plan complete** — all five steps implemented.
