# Design Tokens (Colors, Typography, Spacing)

**VERIFIED FROM FIGMA** - Exact values extracted from Figma Desktop MCP.

---

## Colors

### Primary Colors (from Figma)
```css
:root {
  /* Background */
  --color-bg-page: #f4f4f4;           /* Page background */
  --color-bg-white: #ffffff;          /* Cards, inputs */
  --color-bg-dark: #242424;           /* Footer, dark cards, nav pill */

  /* Text */
  --color-text-primary: #242424;      /* Main text */
  --color-text-light: #f4f4f4;        /* Text on dark bg */
  --color-text-muted: rgba(36, 36, 36, 0.6);        /* Muted text on light */
  --color-text-muted-dark: rgba(244, 244, 244, 0.6); /* Muted text on dark */
  --color-text-footer-muted: #c6cdd1; /* Footer small text */

  /* Border */
  --color-border-light: rgba(36, 36, 36, 0.1);      /* Borders on light bg */
  --color-border-dark: rgba(244, 244, 244, 0.1);    /* Borders on dark bg */
  --color-border-tag: #242424;        /* Tag border */
  --color-border-input-dark: #f4f4f4; /* Input border on dark bg */

  /* Overlay */
  --color-overlay-card: rgba(17, 17, 17, 0.5);      /* Category card overlay */

  /* Category card text */
  --color-card-text: #f4f4f4;
  --color-card-text-muted: rgba(244, 244, 244, 0.4);

  /* Pagination */
  --color-pagination-inactive: #d4d4d4;
}
```

---

## Typography

### Font Family (VERIFIED)
```css
:root {
  --font-primary: 'DM Sans', sans-serif;
}
```

**Font Variants Used:**
- `DM Sans Regular` (400)
- `DM Sans Medium` (500)
- `DM Sans Italic` (400 italic)

### Font Sizes (VERIFIED from Figma)
```css
:root {
  /* Hero title */
  --font-size-hero: 74px;
  --line-height-hero: 74px;
  --letter-spacing-hero: -1.48px;

  /* Footer slogan */
  --font-size-slogan: 56px;
  --line-height-slogan: 60px;
  --letter-spacing-slogan: -1.12px;

  /* Section title (Exercises) */
  --font-size-section: 44px;
  --line-height-section: 48px;
  --letter-spacing-section: -0.88px;

  /* Card title, Quote title */
  --font-size-card-title: 24px;
  --line-height-card-title: 24px;

  /* Body text */
  --font-size-body: 18px;
  --line-height-body: 24px;
  --letter-spacing-body: -0.36px;

  /* Navigation, Buttons */
  --font-size-button: 16px;
  --line-height-button: 24px;

  /* Small text */
  --font-size-small: 14px;
  --line-height-small: 18px;
  --letter-spacing-small: -0.28px;

  /* Category card label */
  --font-size-caption: 12px;
  --line-height-caption: 18px;
}
```

---

## Border Radius (VERIFIED)

```css
:root {
  /* Large elements */
  --radius-hero-image: 60px;
  --radius-nav-pill: 60px;

  /* Buttons & Tags */
  --radius-button: 30px;
  --radius-tag: 30px;
  --radius-input: 30px;

  /* Cards */
  --radius-card-large: 20px;     /* Quote block, news block */
  --radius-category-card: 12px;  /* Category cards */
  --radius-social-icon: 10px;    /* Social icon container */

  /* Pagination */
  --radius-pagination: 18px;
}
```

---

## Spacing (from Figma measurements)

```css
:root {
  /* Container padding */
  --container-padding: 32px;

  /* Gaps */
  --gap-cards: 15px;            /* Between category cards horizontally */
  --gap-cards-vertical: 32px;   /* Between card rows */
  --gap-social-icons: 12px;     /* Between social icons */
  --gap-tabs: 20px;             /* Between filter tabs */
  --gap-tags: 8px;              /* Between tags */

  /* Internal spacing */
  --padding-tag: 16px 16px 4px 4px;  /* Tag padding (px py) */
  --padding-social-icon: 8px;
  --padding-input: 12px 14px;
  --padding-card-large: 40px;
}
```

---

## Component Sizes (VERIFIED)

### Logo
```css
--logo-width: 132px;
--logo-height: 24px;
```

### Navigation Pill
```css
--nav-pill-width: 265px;
--nav-pill-height: 52px;
```

### Social Icons
```css
--social-container-size: 44px;
--social-icon-size: 28px;
```

### Category Cards
```css
--category-card-width: 290px;
--category-card-height: 242px;
```

### Hero Image
```css
--hero-image-width: 1376px;
--hero-image-height: 350px;
```

### Quote Block
```css
--quote-block-width: 444px;
--quote-block-height: 242px;
```

### News Block
```css
--news-block-width: 444px;
--news-block-height: 315px;
```

### Footer Input
```css
--footer-input-width: 352px;
--footer-input-height: 48px;
```

---

## Assets Downloaded

### SVG Icons (src/img/icons/)
- `logo.svg` - Site logo (132x24px)
- `facebook.svg` - Facebook social icon
- `youtube.svg` - YouTube social icon
- `instagram-outer.svg` + `instagram-dot.svg` - Instagram (2 SVG parts)
- `sun.svg` - Hero decoration (38x38px)
- `quote.svg` - Inverted commas decoration (24x24px)
- `calendar-icon.svg` - Daily norm icon (34x32px)
- `ellipse.svg` - Circle background
- `group.svg` - Running person silhouette
- `heart.svg` - Favorites heart icon (20x20px, stroke only)
- `star-filled.svg` - Filled rating star (orange #EEA10C)
- `star-empty.svg` - Empty rating star (20% opacity)
- `close.svg` - Modal close X icon (13.6x13.6px)
- `search.svg` - Search magnifying glass (18x18px)
- `arrow.svg` - Right arrow for "Start" button (16x16px)
- `burger-menu.svg` - Mobile menu hamburger icon (32x32px)
- `running-man.svg` - Exercise card running icon
- `divider.svg` - Horizontal line separator

### Images (src/img/hero/)
- `hero-main.png` - Main hero image (9.7MB - needs optimization)
- `hero-secondary.png` - Small hero image top-right (9.9MB - needs optimization)
- `quote-bg.png` - Quote section background (5.6MB - needs optimization)

**Note:** Hero images are large and should be converted to WebP format for production.

---

## CSS Variables File

Create `src/css/variables.css`:

```css
:root {
  /* Colors */
  --color-bg-page: #f4f4f4;
  --color-bg-white: #ffffff;
  --color-bg-dark: #242424;
  --color-text-primary: #242424;
  --color-text-light: #f4f4f4;
  --color-text-muted: rgba(36, 36, 36, 0.6);
  --color-text-muted-dark: rgba(244, 244, 244, 0.6);
  --color-text-footer: #c6cdd1;
  --color-border-light: rgba(36, 36, 36, 0.1);
  --color-border-dark: rgba(244, 244, 244, 0.1);
  --color-overlay: rgba(17, 17, 17, 0.5);

  /* Typography */
  --font-family: 'DM Sans', sans-serif;

  /* Border Radius */
  --radius-sm: 10px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 30px;
  --radius-hero: 60px;

  /* Transitions */
  --transition: 250ms ease;
}
```

---

## Figma File Reference

**File:** https://www.figma.com/design/GGoxvMIzjsPqxPiKdB2wU8/YourEnergy--Copy-

**Node IDs:**
- Desktop Home: `2:186`
- Footer: `57:5324`
- Header Nav: `82:1458` - `82:1470`
- Category Cards: `45:2515` - `45:2486`
- Quote Block: `44:2338`
- News Block: `64:883`
