# INTEGRATION GUIDE
## How to Apply the Artistic Theme to Your Uniself Project

This guide explains how the **Artistic Theme** is integrated into your Uniself e-book marketplace project. The visual redesign preserves all your existing HTML structure, content, and functionality while introducing a classical, poetry-centric library aesthetic.

---

### Status: Completed Integration
The theme has been successfully integrated across **all pages** of your project:
- `home.html` (Homepage with Ticker, Reviews, and Magazine Explorer)
- `about.html` (Our Story & Values)
- `career.html` (Culture & Open Roles)
- `contact.html` (Forms & Map Support)
- `signin.html` & `signup.html` (Auth Screens)

No further manual updates are required to apply the theme, but please refer to the details below to maintain or customize it.

---

### 1. How the Theme is Structured

To keep all base components working (such as the Hero Scrolling Ticker, Review Sliders, Magazine Reader Modals, and Career Listings), **`style_artistic.css`** has been fully updated to include the core layout rules from `style.css`.

#### Root CSS Variable Mapping
To prevent broken elements, `style_artistic.css` maps compatibility variables in its `:root` block to match the original layout tokens:
```css
:root {
  /* Fonts mapped for compatibility with base components */
  --font-display: 'Cormorant Garamond', serif;
  --font-body: 'Lora', serif;
  --font-sans: 'Lora', serif;
  --font-mono: 'Space Mono', monospace;

  /* Color mapping adjustments for base components */
  --paper: var(--parchment);
  --paper-dim: var(--parchment-2);
  --emerald: var(--teal);
  --gold-deep: #A68037; /* Darker gold accent */
}
```

---

### 2. Stylesheet & Font Links

Each HTML file's `<head>` has been updated to connect to Google Fonts and load `style_artistic.css`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Lora:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style_artistic.css">
```

> [!NOTE]
> We keep `style.css` untouched as a backup. The site pages link directly to `style_artistic.css`.

---

### 3. Scroll Reveal Animations (JavaScript)

To power the fade-in and slide-up animations as components enter the viewport, the following script has been added to the bottom of the `<body>` on all content pages:

```html
<script>
  // Reveal sections on scroll
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => revealer.observe(el));

  // Grid cards stagger reveal
  const gridItems = document.querySelectorAll('.grid-item');
  const itemRevealer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        itemRevealer.unobserve(entry.target); // Performance optimization: stop observing once visible
      }
    });
  }, { threshold: 0.1 });
  gridItems.forEach(el => itemRevealer.observe(el));
</script>
```

#### How to use animations on new elements:
1. **For Sections**: Wrap your content in a `<section class="reveal-on-scroll">` tag. It will slide up smoothly when the user scrolls to it.
2. **For Cards/Grid Items**: Add the class `grid-item` to elements inside a grid (e.g. `<div class="book-card grid-item">`). They will stagger and load one-by-one.

---

### 4. Troubleshooting & Customization

#### Q: Custom Fonts aren't displaying or fallback to serif
- **A**: Ensure the Google Fonts `<link>` stylesheet is in the `<head>` *before* the `<link rel="stylesheet" href="style_artistic.css">` reference.

#### Q: Book shelf covers aren't turning
- **A**: The shelf animation relies on classes `.cover` and `.c1` through `.c6` (to offset delays). Ensure the book elements have these classes.

#### Q: Scroll reveals/staggers are static or not animating
- **A**: Check the browser console (F12) for JavaScript errors. Ensure the script block at the bottom of the page is present and unmodified.

#### Q: How do I change the main gold accent?
- **A**: Open `style_artistic.css`, locate `:root` at the top, and edit:
  ```css
  --gold: #C4A24B;
  --gold-deep: #A68037;
  ```
