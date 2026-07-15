# UNISELF — ARTISTIC THEME
## "For poets, readers, and keepers of books"

### Overview
This artistic theme transforms Uniself into a classical, poetic marketplace designed for poetry book writers and traditional readers. The design emphasizes hand-drawn aesthetics, warm aged tones, and continuous animation that evokes the feeling of a library or art studio.

---

## 1. Color Palette — Warm & Aged

| Variable | Hex | Use |
|---|---|---|
| `--parchment` | `#F5EFE0` | Main background (paper) |
| `--parchment-2` | `#ECE5D2` | Alternating sections |
| `--parchment-3` | `#E4DAC4` | Subtle variations |
| `--ink` | `#2A1F18` | Primary text (dark brown ink) |
| `--ink-soft` | `#4A3F38` | Secondary text |
| `--gold` | `#C4A24B` | Primary accent (gold leaf) |
| `--gold-light` | `#D4B06E` | Gold lighter tone |
| `--rust` | `#7D4F3F` | Button/CTA primary |
| `--rust-dark` | `#6B3F2F` | Hover state |
| `--teal` | `#4A6B5F` | Secondary accent |
| `--verdigris` | `#3F5F5F` | Tags & accents |
| `--coral` | `#A85C4F` | Sale badges, alerts |

**Why this palette?**
- Parchment background mimics aged paper or vellum
- Ink brown (not pure black) feels handwritten
- Gold leaf accents evoke traditional book binding and illumination
- Rust and teal provide warm/cool balance typical of classical printing
- No neon or flat modern colors — everything feels printed or drawn by hand

---

## 2. Typography

| Role | Typeface | Font Stack |
|---|---|---|
| Display / Headings | **Cormorant Garamond** (serif) | `'Cormorant Garamond', serif` |
| Body Text | **Lora** (serif) | `'Lora', serif` |
| Form Fields | Lora (serif, not sans) | Same as body |
| Utilities (tags, eyebrows) | **Lora** | Same as body |

**Philosophy**: All-serif design (no sans-serif anywhere) to reinforce the "book" aesthetic. Cormorant Garamond is classical and engraved; Lora is warm and legible for long text.

---

## 3. Signature Animations

### A. Infinite Book Page Turning (Hero Section)

Six book covers in the hero shelf rotate infinitely with staggered timings:

```css
.cover.c1 { animation: book-turn-1 8s infinite ease-in-out; }
.cover.c2 { animation: book-turn-2 8s infinite ease-in-out; animation-delay: 0.3s; }
/* ...c3 through c6 follow */

@keyframes book-turn-1 {
  0%, 100% { transform: rotateY(0deg) translateY(0); }
  50% { transform: rotateY(-25deg) translateY(-4px); }
}
```

**Effect**: Each book spine gently rotates open, hovers up, then rotates back — like a shelf of books slowly opening and closing, alive and inviting.

**Duration**: 8 seconds per cycle, continuous
**Timing**: `ease-in-out` for smooth, natural motion
**Cascade**: Each cover offset by 0.3s so the motion flows down the shelf

### B. Scroll Reveal Animations

```css
.reveal-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s cubic-bezier(0.34, 1.56, 0.64, 1),
              transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.reveal-on-scroll.in-view {
  opacity: 1;
  transform: translateY(0);
}
```

**Effect**: Elements fade in and rise gently as they enter the viewport — the cubic-bezier creates a subtle bounce at the end.

### C. Staggered Grid Item Reveals

Cards in grids (books, authors, publishers, magazines) appear one by one:

```css
.grid-item {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.grid-item.visible {
  opacity: 1;
  transform: translateY(0);
}
```

Each item's reveal is delayed by its order, creating a cascade down the page.

### D. Hover Card Lift

```css
.card:hover {
  box-shadow: var(--shadow-lift);
  transform: translateY(-4px);
  border-color: var(--gold);
}
```

**Effect**: Cards hover slightly and gain a gold border on interaction — subtle but tactile.

### E. Button Ripple on Hover

```css
.btn::before {
  content: '';
  position: absolute;
  top: 50%; left: 50%;
  width: 0; height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.btn:hover::before {
  width: 300px;
  height: 300px;
}
```

**Effect**: A subtle radial ripple expands from the button center on hover — premium, tactile feel.

### F. Ticker Scroll Animation

```css
@keyframes scroll-left {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.hero-ticker-track {
  animation: scroll-left 60s linear infinite;
}
```

**Effect**: Featured books scroll endlessly left-to-right in the hero ticker band. Pauses on hover.

---

## 4. Layout & Spacing

- **Container max-width**: 1240px
- **Main padding**: 32px (20px on mobile)
- **Section padding**: 80px vertical (60px on mobile)
- **Card border-radius**: 12px
- **Grid gap**: 20–24px (responsive)

---

## 5. Decorative Elements

### Ornaments (`<div class="ornament">`)
Horizontal dividers with gold accents:
```css
.ornament {
  height: 8px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  margin: 20px 0;
  opacity: 0.4;
  position: relative;
}
.ornament::before, .ornament::after {
  content: '✦';
  position: absolute;
  color: var(--gold);
  font-size: 18px;
}
```

### Hand-Drawn Effect (`<span class="hand-drawn">`)
Adds an underline with gold decoration:
```css
.hand-drawn {
  text-decoration: underline;
  text-decoration-color: var(--gold);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}
```

---

## 6. Component Styling

### Book Cards (`.book-card`, `.book-cover`)
- Height: 220px (cover), full card is flexible
- Three-layer depth effect:
  1. Base image with `background-size: cover`
  2. Overlay gradient (light top, dark bottom)
  3. Spine edge (dark stripe on left)
- Hover: Lifts & rotates slightly (`translateY(-8px) rotateX(2deg)`)

### Magazine Cards (`.mag-card`)
- Larger, poster-style: 280px × aspect ratio
- Always have a title over the image
- Hover: Lifts and scales (`translateY(-8px) scale(1.03)`)

### Author/Publisher Cards (`.pub-card`, `.author-card`)
- Framed style with a subtle gold inner border
- Avatar circle with initials
- Name, role, and count text
- Hover: Lifts and turns slightly gold

### Category Tiles (`.cat-tile`)
- Spine-style left border (5px, gradient from gold to rust)
- Hover: Border widens to 8px, tile shifts right/up
- Contains icon, count, and category name

---

## 7. Responsiveness

**Breakpoints**:
- **Desktop**: Full layout (1024px+)
- **Tablet** (768–1024px): Nav collapses, grids to 2 columns
- **Mobile** (<640px): Single column, shelf animation hidden, simplified hero

---

## 8. Accessibility

- **Focus states**: All interactive elements have `:focus-visible` with gold outline
- **Motion respect**: `@media (prefers-reduced-motion: reduce)` disables animations
- **Contrast**: Text meets WCAG AA on all backgrounds
- **Skip link**: `<a href="#main" class="skip-link">` at top of page

---

## 9. Usage Instructions

### To apply this theme:

1. **Replace the old `style.css`** with `style_artistic.css` or merge the artistic rules into your existing file
2. **Ensure fonts are loaded**:
   ```html
   <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Lora:wght@400;500;600&display=swap" rel="stylesheet">
   ```
3. **No HTML changes required** — all styling is CSS-only. Existing structure is preserved.
4. **Add `.reveal-on-scroll` class** to any element you want to fade/slide in on scroll, then initialize with JavaScript (see below).

### JavaScript Initialization (Scroll Reveals)

Add this to your page or a separate `script.js`:

```javascript
// Reveal elements on scroll
const reveals = document.querySelectorAll('.reveal-on-scroll');

const revealer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => revealer.observe(el));

// Grid item stagger
const gridItems = document.querySelectorAll('.grid-item');
const itemRevealer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

gridItems.forEach(el => itemRevealer.observe(el));
```

---

## 10. Customization

### Change accent colors:
Edit the `:root` variables at the top of `style_artistic.css`:
```css
:root {
  --gold: #C4A24B;        /* Primary accent */
  --rust: #7D4F3F;        /* CTA buttons */
  --teal: #4A6B5F;        /* Secondary accent */
}
```

### Adjust animation speed:
- Book turns: Change `8s` in `.cover` animations
- Scroll reveals: Change `0.8s` in `.reveal-on-scroll`
- Ticker: Change `60s` in `.hero-ticker-track`

### Modify book-turn effect:
Edit rotation angle in `@keyframes book-turn-*`:
```css
@keyframes book-turn-1 {
  50% { transform: rotateY(-35deg) translateY(-6px); } /* Increase rotation */
}
```

---

## 11. Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge) with CSS Grid, CSS Variables, backdrop-filter
- Graceful degradation for older browsers (animations won't run, but layout is stable)
- Touch/mobile-optimized with hardware acceleration

---

## 12. Performance Notes

- Animations use `transform` and `opacity` (GPU-accelerated)
- No janky layout shifts or reflows
- Lazy-load images on cards for faster page load
- Ticker animation pauses on `:hover` to reduce CPU when user is reading
- Respects `prefers-reduced-motion` for users who request it

---

## 13. What's Different from the Original

| Aspect | Original | Artistic Theme |
|---|---|---|
| Palette | Navy + Gold | Parchment + Rust + Gold |
| Typography | Sans-serif for body | All serif (Cormorant + Lora) |
| Animations | Static or simple hover | Infinite book turns, scroll reveals, staggered grids |
| Feel | Modern ecommerce | Classical library/art studio |
| Book Shelf | Static display | Continuously turning pages |
| Cards | Flat with underline | Lifted with gold frame effect |
| Buttons | Solid fill | Ripple effect on hover |

---

## Support

For questions or customization, refer to the CSS comments throughout `style_artistic.css` or consult the Uniself design system documentation.
