# Uniself — UI/UX Design System
**Book & Magazine Marketplace — Home, About, Careers, Contact**

---

## 1. Concept

Every AI-generated ecommerce mockup reaches for the same cream-and-terracotta palette. Uniself is a bookstore, so the design is built around an actual bookstore idea: **the shelf**.

- The hero on the homepage is a CSS-built bookshelf — colored "spines" you can hover to see them lift, like pulling a book off a shelf.
- The category navigation bar (`.spine-nav`) is styled as a row of book spines, each with a distinct accent color.
- Book cards tilt and lift on hover (`.book-cover:hover`), imitating the physical motion of pulling a book forward.
- Magazines get a **separate visual language** from books (dark ground, poster-style covers, aspect-ratio 3:4) so customers immediately read the difference between a book listing and a magazine issue.

This is the signature element referenced throughout: **the shelf as interaction, not decoration.**

---

## 2. Color Palette

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#16213D` | Primary dark — nav, headers, hero backgrounds, body text on light |
| `--ink-soft` | `#2B3A5C` | Hover state on ink surfaces |
| `--paper` | `#FAF6EF` | Page background (warm paper, not stark white) |
| `--paper-dim` | `#F1EADB` | Alternating section background, wells |
| `--gold` | `#E8A33D` | Primary accent — CTAs, prices, highlights |
| `--gold-deep` | `#C77F1F` | Gold hover/active state |
| `--emerald` | `#2F6B4F` | Secondary accent — success states, newsletter, one shelf color |
| `--coral` | `#E2503F` | Sale badges, urgency, wishlist heart |
| `--charcoal` | `#23211D` | Body copy |
| `--line` | `#E4DBC8` | Hairline borders on paper background |

**Why this combination:** navy + warm gold is a "library reading lamp" pairing — serious but inviting — while emerald and coral are pulled straight from actual book-cover design conventions, used sparingly as category/status accents rather than covering large surfaces. No single accent dominates; each section of the site (books, magazines, publishers) gets a slightly different color emphasis so the page doesn't feel monotone across a long scroll.

---

## 3. Typography

| Role | Typeface | Used for |
|---|---|---|
| Display | **Fraunces** (serif, variable optical size) | H1–H4, book titles on covers, hero headline |
| Body | **Manrope** (sans-serif) | Paragraphs, nav, buttons, form labels |
| Utility / Mono | **Space Mono** | Prices, category eyebrows, SKU-style labels, issue numbers |

Fraunces is used *only* for headings and book-cover titles — never for paragraph copy — so it reads as a considered accent rather than the whole page's voice. Space Mono on prices and eyebrows borrows the feel of a printed price sticker / library catalog card, reinforcing the bookstore concept in small structural details rather than through big decoration.

Loaded via Google Fonts:
```html
https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,450;0,9..144,600;0,9..144,700;1,9..144,500&family=Manrope:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap
```

---

## 4. Layout System

- **Container:** max-width `1240px`, `32px` side padding (`20px` on mobile).
- **Grid:** CSS Grid for book/category/publisher/author rows; responsive breakpoints at `1080px` and `640px`.
- **Radius scale:** `6px` (buttons/inputs) · `12px` (cards) · `20px` (banners/CTAs).
- **Shadow scale:** a quiet resting shadow (`--shadow-card`) and a stronger lift shadow (`--shadow-lift`) used only on hover — nothing floats by default.

### Page structure (shared across all 4 pages)
1. Utility bar (seller link, help center, locale)
2. Main nav — logo, ecommerce-style search bar with category dropdown, wishlist/cart/account icons
3. Spine category nav (home page only — full category browsing)
4. Page hero
5. Content sections, alternating `--paper` / `--paper-dim` backgrounds for scroll rhythm
6. Footer — Shop / Company / Support / **Portals** (Customer, Seller, Admin dashboard entry points) / social

---

## 5. Page-by-Page Notes

### Home (`home.html`)
- Hero: CSS-built shelf illustration (no external images — fully self-contained), headline, search-adjacent CTAs, live stat row.
- Category grid styled as spine-tabbed tiles.
- **Top-selling books** — 5-across grid, hover-tilt cards, wishlist heart, rating, strike-through price + "% off" badge, all data admin-manageable in the real build (title, author, price, discount, genre tag).
- Vendor-recruitment banner (gold gradient) — separates shopper content from seller-acquisition messaging.
- **Top publishers** row and **Top authors** row — both meant to be admin-curated/dynamic per your spec.
- **Magazines** section — visually distinct (dark background, poster cards, "preview free pages" pill) so it doesn't feel like a re-skinned book grid.
- Newsletter capture (emerald block) before footer.

### About (`about.html`)
- Page hero with a smaller shelf motif.
- Stats strip (founded year, publishers, titles, readers, cities).
- Two-column story block.
- Four-value grid (spine-tile pattern reused from home for visual consistency).
- Leadership row (reuses `.author-card` component).
- CTA into Careers.

### Careers (`career.html`)
- Page hero with role-focused CTAs.
- "Why work here" spine-tile grid.
- Quick stats strip.
- **Open roles list** — each row is a real list-item component (department icon, title, meta, experience tag, Apply button) — built to map directly onto a CI4 `job_postings` table (title, department, type, location, experience_range, status).
- Closing CTA for open applications.

### Contact (`contact.html`)
- Page hero.
- Two-column: contact form (name, email, "I am a…" role selector — reader/publisher/seller/press, subject, message) + direct-contact cards (email, partnerships line, office address, support hours) + a CSS-pattern map placeholder (swap for a real embed in build).
- FAQ spine-tile grid to deflect repeat tickets before the form.

---

## 6. Components Reference (class names)

| Component | Class | Notes |
|---|---|---|
| Book card | `.book-card` `.book-cover` | Hover-tilt, gradient cover, genre tag, wishlist button |
| Magazine card | `.mag-card` | 3:4 aspect, dark gradient, issue + preview pill |
| Category tile | `.cat-tile` | Colored left spine-dot per item |
| Publisher card | `.pub-card` | Circular initial mark + title count |
| Author card | `.author-card` | Avatar + role + stat line |
| Buttons | `.btn-primary` `.btn-outline` `.btn-ghost-light` | Gold-fill / ink-outline / light-outline for dark sections |
| Banner / Newsletter | `.banner` `.newsletter` | Full-bleed CTA blocks, gold and emerald respectively |
| Spine nav | `.spine-nav` | Category bar styled as book spines |

---

## 7. Accessibility & Quality Floor

- Visible focus states (`:focus-visible`) in gold-deep on every interactive element.
- `prefers-reduced-motion` respected — hover/tilt transitions disabled for users who request it.
- Skip-to-content link on every page.
- Responsive down to mobile (grids collapse at 1080px and 640px breakpoints).
- Color contrast: body text (`--charcoal` on `--paper`) and nav text (`--white` on `--ink`) both meet WCAG AA.

---

## 8. What's Not in This Deliverable

This is UI/UX only, as requested — no backend logic, no live data, no auth. Not included here (flag for a follow-up build):
- Product detail page, cart, wishlist, checkout, address, payment pages
- Customer / Admin / Seller dashboard screens
- Login / signup flows (Portals in the footer are placeholder entry points)
- Magazine reader / PDF preview UI
- Real map embed on Contact

## 8b. Polish Pass — Cover Realism

To move past flat placeholder blocks, every cover surface (`.cover`, `.book-cover`, `.mag-card`) now has three stacked layers instead of one flat gradient:

1. **Grain** — an inline SVG noise filter at low opacity, blended with `mix-blend-mode: overlay`, so covers read as printed material instead of solid UI color.
2. **Vignette** — a soft diagonal light-to-shadow gradient for depth, imitating how a cover photographs under gallery lighting.
3. **Shine sweep** — a diagonal highlight that sweeps across the cover on hover (`.shine`), the same cue used on premium product cards (Apple, high-end retail) to signal "this is interactive."

Each book cover also got real cover anatomy: a **spine edge** (dark strip on the left, like the physical spine), a **genre seal** (a small circular badge with a line icon — quill for poetry, dagger for thriller, briefcase for business, etc.), and a **title rule** (a short underline before the title, standard in cover typography to separate kicker from headline).

Deliberately **not** included: scraped stock photography or real book cover art. Stock images pulled from a generic web search carry unclear licensing, and actual published covers are copyrighted per-title — neither is safe to hardcode into a template. In the real build, cover art should come from the vendor's upload or an ISBN/cover-lookup API at listing time; this template's job is to define how that image gets framed and treated once it arrives.

## 9. Files in This Delivery

```
home.html      → Homepage (hero, categories, bestsellers, publishers, authors, magazines, newsletter)
about.html     → About Us
career.html    → Careers
contact.html   → Contact Us
style.css      → Shared design system (all tokens, components, responsive rules)
```

Open `home.html` in a browser — all four pages link to each other through the nav and footer.
