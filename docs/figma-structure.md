# Figma Design Structure

## Figma Links

| Resource | Link |
|----------|------|
| Original | https://www.figma.com/file/1ifqGcQBIzMoc21yIqyV5q/Your-energy |
| Copy (for MCP) | https://www.figma.com/design/k6AwUSoWCZ2YX1t7J7Dgsf/YourEnergy--Copy- |

---

## Breakpoints

| Device | Width | Container Padding |
|--------|-------|-------------------|
| Mobile | 375px | 20px |
| Tablet | 768px | 32px |
| Desktop | 1440px | 32px |

---

## Page Node IDs

| Page | Desktop | Tablet | Mobile |
|------|---------|--------|--------|
| Home | 2:186 | 83:2374 | 87:4798 |
| Exercises | 65:912 | 83:2597 | 87:7919 |
| Favorites | 49:3929 | 83:3965 | 88:10214 |
| Modal Exercise | 3221:473 | 3221:2173 | 3221:3966 |
| Modal Rating | 3221:1460 | 3221:3146 | 3221:4794 |
| Menu (Mobile) | - | - | 120:18016 |

---

## Header Structure

### Mobile (375px)
- Logo: 132x24px
- Burger menu icon: 32x32px (align-justify)
- Padding: 20px

### Tablet (768px)
- Logo: 132x24px
- Menu container: 233x52px (rounded rectangle background)
  - Home link: 68x36px (with active state)
  - Favorites link
- Socials: 156x44px (3 icons, 44x44px each, 56px gap)
- Padding: 32px

### Desktop (1440px)
- Same as Tablet
- Menu container: 265x52px

---

## Hero Section

### Content
- Title: "Get Body in shape, Stay healthy"
- Subtitle: "Transform your physique and embrace a healthier lifestyle..."
- Tags: #Sport, #Healthy, #Workout, #Diet (interactive buttons)
- Sun icon decoration

### Image Sizes
| Device | Image Size |
|--------|------------|
| Mobile | 335x460px |
| Tablet | 704x550px |
| Desktop | 1376x350px |

---

## Filter Tabs

- Muscles (default active)
- Body parts
- Equipment

Active state: underline (4px height)

---

## Category Cards Grid

### Mobile
- 1 column
- Card: 335x225px
- 9 cards per page

### Tablet
- 3 columns
- Card: 225x225px
- Gap: 15px (between cards), 32px (between rows)
- 12 cards per page (4 rows x 3)

### Desktop
- 3 columns
- Card: 290x242px
- Gap: 15px (between cards), 32px (between rows)
- 12 cards per page (4 rows x 3)

---

## Exercise Cards (Exercises Page)

### Desktop
- 2 columns
- Card: 442x141px
- Gap: 16px

### Card Structure
- Badge (workout type): 76x26px
- Rating: star icon + number
- Title with run icon
- Start button: "Start" + arrow icon (61x24px)
- Info row: Calories | Body part | Target

---

## Quote Block

- Desktop: 444x242px
- Contains: icon, author quote text, author name
- Inverted commas decoration icon (24x24px)

---

## Daily Norm Block (News)

- Desktop: 444x315px
- Icon with label
- Title: "Daily norm of sports"
- Description text about 110 minutes

---

## Pagination

- Number buttons: 32x32px
- Active state: filled background
- Gap between numbers: 8px

---

## Footer Structure

### Mobile (375px)
- Height: 590px
- Vertical layout
- Logo: 132x24px
- Socials: 144x40px (3 icons, 40x40px, 52px gap)
- Slogan: "Transforming your body shape with us"
- Subscribe form:
  - Email input: 335x42px
  - Send button: 335x42px
- Copyright texts at bottom

### Tablet (768px)
- Height: 534px
- Two-column layout
- Left: Logo, Socials
- Right: Slogan, Subscribe form (352x116px)

### Desktop (1440px)
- Height: 328px
- Three-column layout
- Left: Logo, Socials
- Center: Slogan
- Right: Subscribe form

---

## Modal: Exercise Details

### Size
| Device | Size |
|--------|------|
| Desktop | 708x486px |
| Tablet | 704x486px |
| Mobile | 335x825px |

### Structure
- Close button (x): 28x28px (top-right)
- GIF/Video: 270x259px
- Title
- Rating: number + 5 stars (18x18px each)
- Info grid:
  - Target
  - Body part
  - Equipment
  - Time
  - Popularity
- Description text
- Buttons row:
  - "Add to favorites" (194x48px) with heart icon
  - "Give a rating" (141x48px)

---

## Modal: Rating

### Size
- Desktop/Tablet: 430x412px
- Mobile: smaller

### Structure
- Close button (x): 28x28px
- Title (rating number)
- Star rating: 5 stars (24x24px each)
- Email input: 350x48px
- Comment textarea: 350x106px
- Send button: 350x48px

---

## Favorites Page

### Structure
- Same header as Home
- Quote block (left side)
- Daily norm block (below quote)
- Exercise cards grid (right side)
- Same footer

### Empty State
- Message: "It appears that you haven't added any exercises to your favorites yet..."
- Different layout for empty favorites

---

## Menu Mobile (Burger)

- Full-screen overlay
- Logo at top
- Navigation links: Home, Favorites
- Social icons at bottom
- Close button

---

## Icons Used

- Logo: custom SVG
- Social: Facebook, Instagram, YouTube (28x28px in 44x44px container)
- Burger menu: align-justify
- Close: x icon
- Heart: for favorites
- Star: for rating
- Arrow: for Start button
- Run icon: for exercise title
- Search icon: 18x18px
- Sun icon: decorative

---

## Typography (needs verification from Figma)

| Element | Size (estimate) |
|---------|-----------------|
| H1 (Hero title) | 48-64px |
| H2 (Section title) | 32-48px |
| Body text | 16-18px |
| Small text | 14px |
| Button text | 18-24px |

---

## Spacing System (from measurements)

- Container padding: 20px (mobile), 32px (tablet/desktop)
- Card gap: 15-16px
- Row gap: 32px
- Section gap: 80-100px
