# Assets Export Guide

## Figma File
https://www.figma.com/design/k6AwUSoWCZ2YX1t7J7Dgsf/YourEnergy--Copy-

---

## Як експортувати

### SVG Icons (Copy as SVG)
1. Виділи іконку в Figma
2. `Cmd/Ctrl + Shift + C` → Copy as SVG
3. Вставити в `src/img/icons/` або в sprite

### Images (Export)
1. Виділи зображення
2. Права панель → Export
3. Вибери формат та scale
4. Download

---

## Checklist: Icons (SVG)

### Social Icons
- [ ] `facebook.svg` - Node: `61:812` (icons / 40x40 / facebook)
- [ ] `instagram.svg` - Node: `61:814` (icons / 40x40 / instagram)
- [ ] `youtube.svg` - Node: `61:816` (icons / 40x40 / youtube)

### UI Icons
- [ ] `burger.svg` - Node: `87:4801` (align-justify) - Mobile menu trigger
- [ ] `close.svg` - Node: `3221:896` (x icon) - Modal close
- [ ] `heart.svg` - Node: `3221:936` (heart) - Favorites button
- [ ] `heart-filled.svg` - (filled version for active state)
- [ ] `star.svg` - Node: `3221:899` (Star) - Rating
- [ ] `star-filled.svg` - (filled version)
- [ ] `arrow.svg` - Node: `3221:516` (arrow) - Start button
- [ ] `search.svg` - Node: `3221:480` (search) - Search input
- [ ] `run.svg` - Exercise card icon (find in card title)
- [ ] `trash.svg` - Delete from favorites (if different from heart)

### Decorative Icons
- [ ] `sun.svg` - Node: `3221:379` - Hero decoration
- [ ] `quote.svg` - Node: `95:10861` (inverted commas) - Quote block
- [ ] `calendar.svg` - Node: `64:890` (fluent:food-24-filled) - Daily norm icon

---

## Checklist: Logo

- [ ] `logo.svg` - Node: `59:803` or `82:1458` (logo frame)
  - Розмір: 132x24px
  - Один файл для всіх breakpoints

---

## Checklist: Hero Images

### Main Hero Image
- [ ] `hero-desktop.webp` - Node: `2:233` - 1394x929px (crop to 1376x350)
- [ ] `hero-desktop@2x.webp` - 2x scale
- [ ] `hero-tablet.webp` - 704x550px area
- [ ] `hero-tablet@2x.webp`
- [ ] `hero-mobile.webp` - 335x460px area
- [ ] `hero-mobile@2x.webp`

### Secondary Hero Image (small, top-right on desktop)
- [ ] `hero-secondary.webp` - Node: `2:237` - 168x100px visible area
- [ ] `hero-secondary@2x.webp`

---

## Checklist: Placeholder/Decorative Images

### Quote Section Image
- [ ] `quote-bg.webp` - Node: `45:2443` - 444x242px

---

## SVG Sprite Structure

Рекомендована структура для `src/img/sprite.svg`:

```xml
<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
  <!-- Social -->
  <symbol id="icon-facebook" viewBox="0 0 24 24">...</symbol>
  <symbol id="icon-instagram" viewBox="0 0 24 24">...</symbol>
  <symbol id="icon-youtube" viewBox="0 0 24 24">...</symbol>

  <!-- UI -->
  <symbol id="icon-burger" viewBox="0 0 32 32">...</symbol>
  <symbol id="icon-close" viewBox="0 0 28 28">...</symbol>
  <symbol id="icon-heart" viewBox="0 0 20 20">...</symbol>
  <symbol id="icon-heart-filled" viewBox="0 0 20 20">...</symbol>
  <symbol id="icon-star" viewBox="0 0 18 18">...</symbol>
  <symbol id="icon-star-filled" viewBox="0 0 18 18">...</symbol>
  <symbol id="icon-arrow" viewBox="0 0 16 16">...</symbol>
  <symbol id="icon-search" viewBox="0 0 18 18">...</symbol>
  <symbol id="icon-run" viewBox="0 0 24 24">...</symbol>
  <symbol id="icon-trash" viewBox="0 0 20 20">...</symbol>

  <!-- Decorative -->
  <symbol id="icon-sun" viewBox="0 0 59 59">...</symbol>
  <symbol id="icon-quote" viewBox="0 0 24 24">...</symbol>
  <symbol id="icon-calendar" viewBox="0 0 20 20">...</symbol>
</svg>
```

Використання в HTML:
```html
<svg class="icon" width="24" height="24">
  <use href="./img/sprite.svg#icon-facebook"></use>
</svg>
```

---

## File Structure After Export

```
src/
├── img/
│   ├── sprite.svg          # All icons in one sprite
│   ├── logo.svg            # Logo
│   ├── hero/
│   │   ├── hero-desktop.webp
│   │   ├── hero-desktop@2x.webp
│   │   ├── hero-tablet.webp
│   │   ├── hero-tablet@2x.webp
│   │   ├── hero-mobile.webp
│   │   ├── hero-mobile@2x.webp
│   │   ├── hero-secondary.webp
│   │   └── hero-secondary@2x.webp
│   └── decorative/
│       └── quote-bg.webp
```

---

## Export Settings

### SVG
- Include "id" attribute: No
- Outline text: Yes
- Flatten transforms: Yes

### WebP/PNG
| Type | Format | Quality |
|------|--------|---------|
| Hero images | WebP | 80-85% |
| @2x versions | WebP | 75-80% |
| Fallback | PNG | - |

---

## Скріншоти для референсу (вже отримані)

- ✅ Desktop Home - `2:186`
- ✅ Mobile Home - `87:4798`
- ✅ Tablet Home - `83:2374`

### Потрібно вручну (rate limit):
- Modal Exercise - `3221:895`
- Modal Rating - `3221:1930`
- Favorites Desktop - `49:3929`
- Mobile Menu - `120:18016`
- Exercises Page - `65:912`

---

## Quick Export Commands (Figma)

| Action | Shortcut |
|--------|----------|
| Copy as SVG | `Cmd/Ctrl + Shift + C` |
| Export selected | `Cmd/Ctrl + Shift + E` |
| Copy CSS | `Cmd/Ctrl + Alt + C` (in Dev Mode) |
