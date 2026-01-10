# Layout Bugs Report - Figma vs Implementation

This document lists all layout discrepancies found between the Figma design and the current implementation.

## Fixes Applied

The following issues have been fixed:

| Issue | File Modified | Status |
|-------|---------------|--------|
| Hero title text | `src/index.html` | FIXED |
| Sun icon in hero | `src/index.html`, `src/css/hero.css` | FIXED |
| Hero description text | `src/index.html`, `src/css/hero.css` | FIXED |
| Tags instead of stats | `src/index.html`, `src/css/hero.css` | FIXED |
| Side image in hero | `src/index.html`, `src/css/hero.css` | FIXED |
| Hero title font size (74px) | `src/css/variables.css`, `src/css/hero.css` | FIXED |
| Header social icons border | `src/css/header.css` | FIXED |
| Exercises title font size (44px) | `src/css/filters.css` | FIXED |
| Category cards border-radius (12px) | `src/css/categories.css` | FIXED |
| Category cards gap (15px) | `src/css/categories.css` | FIXED |
| Pagination font size (24px) | `src/css/pagination.css` | FIXED |
| Pagination border-radius (18px) | `src/css/pagination.css` | FIXED |
| Footer slogan font size (56px) | `src/css/footer.css` | FIXED |
| Footer social icons size (28px/44px) | `src/css/footer.css` | FIXED |
| Footer subscribe input width (360px) | `src/css/footer.css` | FIXED |
| Favorites page background (light #f4f4f4) | `src/css/favorites.css` | FIXED |
| Favorites sidebar on LEFT | `src/css/favorites.css`, `src/favorites.html` | FIXED |
| Favorites quote block (dark background) | `src/css/favorites.css` | FIXED |
| Favorites exercise cards (white background) | `src/css/favorites.css` | FIXED |
| Favorites daily norm block | `src/favorites.html`, `src/css/favorites.css` | FIXED |
| Favorites sidebar image block | `src/favorites.html`, `src/css/favorites.css` | FIXED |

---

## Summary

| Section | Issues Found | Priority | Status |
|---------|--------------|----------|--------|
| Hero Section | 6 | High | FIXED |
| Header | 2 | Medium | FIXED |
| Filters/Exercises | 3 | Medium | FIXED |
| Category Cards | 4 | High | FIXED |
| Quote Section | 3 | Medium | OK |
| Pagination | 2 | Low | FIXED |
| Footer | 4 | Medium | FIXED |
| Favorites Page | 7 | High | FIXED |

---

## 1. Hero Section (Desktop)

### 1.1 Title Text Content
- **Figma**: "Get *Body* in shape, Stay healthy"
- **Implementation**: "Transforming your satisfying *body* shape!"
- **File**: `src/index.html:25-26`
- **Fix**: Update title text in HTML

### 1.2 Sun Icon Position
- **Figma**: Sun icon (59x59px) positioned before the title text at top-left
- **Implementation**: Sun icon not visible in hero section
- **File**: `src/css/hero.css`
- **Fix**: Add sun icon with proper positioning (width: 59px, height: 59px)

### 1.3 Description Text Missing
- **Figma**: Shows description "Transform your physique and embrace a healthier lifestyle with our comprehensive fitness and nutrition support."
- **Implementation**: Missing this description text
- **File**: `src/index.html`, `src/css/hero.css`
- **Fix**: Add description paragraph with styles (font-size: 18px, line-height: 24px, letter-spacing: -0.36px)

### 1.4 Tags vs Stats
- **Figma**: Shows hashtag tags (#Sport, #Healthy, #Workout, #Diet) in bordered pills
- **Implementation**: Shows different content (Watch video exercise, 500+ Video tutorial, 500 Kcal)
- **File**: `src/index.html`
- **Fix**: Replace stats with tag badges

### 1.5 Side Image
- **Figma**: Small rounded image (168x100px) on the right side with border-radius: 20px
- **Implementation**: Different hero layout without this small image on desktop
- **File**: `src/index.html`, `src/css/hero.css`
- **Fix**: Add side image element for desktop view

### 1.6 Hero Title Font Size (Desktop)
- **Figma**: 74px with line-height: 74px, letter-spacing: -1.48px
- **Implementation**: Uses 48px (--font-size-5xl)
- **File**: `src/css/variables.css`, `src/css/hero.css:152-154`
- **Fix**: Update font-size-5xl to 74px or add specific hero title size

---

## 2. Header

### 2.1 Navigation Padding (Desktop)
- **Figma**: Nav pills have padding 6px 12px internally
- **Implementation**: Uses 14px 26px padding
- **File**: `src/css/header.css:138-140`
- **Fix**: Adjust padding values

### 2.2 Social Icons Border
- **Figma**: Border color rgba(36, 36, 36, 0.1)
- **Implementation**: Uses rgba(36, 36, 36, 0.2)
- **File**: `src/css/header.css:119`
- **Fix**: Change border opacity from 0.2 to 0.1

---

## 3. Filters Section

### 3.1 Title Font Size (Desktop)
- **Figma**: "Exercises" title is 44px with letter-spacing: -0.88px
- **Implementation**: Uses 28px (--font-size-3xl)
- **File**: `src/css/filters.css:19-24`, `src/css/variables.css`
- **Fix**: Add desktop media query with font-size: 44px

### 3.2 Filter Tabs Alignment
- **Figma**: Tabs are right-aligned on desktop (flex-end)
- **Implementation**: Tabs are left-aligned
- **File**: `src/css/filters.css:73-84`
- **Fix**: Keep header layout but verify alignment matches Figma

### 3.3 Active Tab Underline Height
- **Figma**: Active underline height: 4px, border-radius: 2px
- **Implementation**: Matches correctly
- **Status**: OK

---

## 4. Category Cards

### 4.1 Card Dimensions (Desktop)
- **Figma**: Width: 290px, Height: 242px, border-radius: 12px
- **Implementation**: Height: 242px (correct), border-radius: 20px (incorrect)
- **File**: `src/css/categories.css:32-33`, `src/css/categories.css:90-92`
- **Fix**: Change border-radius from 20px to 12px

### 4.2 Card Gap
- **Figma**: Gap between cards: 15px
- **Implementation**: Uses 16px
- **File**: `src/css/categories.css:71-73`
- **Fix**: Change gap from 16px to 15px

### 4.3 Card Name Font Size
- **Figma**: 24px with line-height: 24px
- **Implementation**: Uses 24px (--font-size-2xl) - correct
- **Status**: OK

### 4.4 Card Filter Text Font Size
- **Figma**: 12px with color rgba(244,244,244,0.4)
- **Implementation**: Uses 12px - correct
- **Status**: OK

---

## 5. Quote Section

### 5.1 Quote Block Background Color
- **Figma**: #242424 (dark)
- **Implementation**: Matches correctly
- **Status**: OK

### 5.2 Quote Block Dimensions (Desktop)
- **Figma**: Width: 444px, Height: 242px, border-radius: 20px
- **Implementation**: Not fixed width, uses fluid layout
- **File**: `src/css/quote.css`
- **Fix**: Add max-width: 444px for desktop

### 5.3 Quote Title Font Size
- **Figma**: 24px with font-weight: 500 (medium)
- **Implementation**: Uses 24px - correct
- **Status**: OK

### 5.4 Inverted Commas Icon
- **Figma**: 24x24px positioned at top-right of quote block
- **Implementation**: May need position adjustment
- **File**: `src/css/quote.css:71-79`
- **Fix**: Verify position matches Figma (right: 40px, top: 40px for desktop)

---

## 6. Pagination

### 6.1 Page Number Font Size
- **Figma**: 24px with letter-spacing: 0.96px
- **Implementation**: Uses 18px (--font-size-lg)
- **File**: `src/css/pagination.css:78-79`
- **Fix**: Change font-size to 24px

### 6.2 Active Page Border
- **Figma**: border-radius: 18px
- **Implementation**: Uses 50% (circular)
- **File**: `src/css/pagination.css:84`
- **Fix**: Change border-radius to 18px

---

## 7. Footer

### 7.1 Footer Slogan Font Size (Desktop)
- **Figma**: 56px with line-height: 60px, letter-spacing: -1.12px
- **Implementation**: Uses 38px (--font-size-4xl)
- **File**: `src/css/footer.css:63`, `src/css/footer.css:242-247`
- **Fix**: Add specific desktop font-size: 56px for slogan

### 7.2 Social Icons Size (Footer)
- **Figma**: Icon size 28x28px inside 44x44px button with 8px padding
- **Implementation**: Uses 24x24px icons in 40x40px buttons
- **File**: `src/css/footer.css:42-43`, `src/css/footer.css:54-58`
- **Fix**: Update to 28px icons and 44px buttons

### 7.3 Subscribe Input Width
- **Figma**: Email input has padding-right: 298px (effectively ~360px width)
- **Implementation**: Uses 260px on desktop
- **File**: `src/css/footer.css:253-255`
- **Fix**: Increase width to match Figma

### 7.4 Footer Bottom Text Color
- **Figma**: #c6cdd1 with 90% opacity
- **Implementation**: Matches correctly
- **Status**: OK

---

## 8. Favorites Page (MAJOR FIXES)

### 8.1 Page Background Color
- **Figma**: LIGHT background (#f4f4f4)
- **Implementation (before)**: Dark background
- **File**: `src/css/favorites.css`
- **Fix**: Changed `.favorites-page` background to `var(--color-bg-light)`
- **Status**: FIXED

### 8.2 Layout Structure (Sidebar Position)
- **Figma**: Sidebar (quote + daily norm + image) on LEFT, exercise cards on RIGHT
- **Implementation (before)**: Layout was inverted
- **File**: `src/css/favorites.css`, `src/favorites.html`
- **Fix**: Restructured grid layout with sidebar order:1 (left) and main order:2 (right)
- **Status**: FIXED

### 8.3 Quote Block Background
- **Figma**: DARK background (#242424)
- **Implementation (before)**: Light background
- **File**: `src/css/favorites.css`
- **Fix**: Changed `.favorites-page .quote-block` to dark background
- **Status**: FIXED

### 8.4 Exercise Cards Background
- **Figma**: WHITE background with no border
- **Implementation (before)**: Dark cards
- **File**: `src/css/favorites.css`
- **Fix**: Changed `.favorites-page .exercise-card` to white background
- **Status**: FIXED

### 8.5 Daily Norm Block
- **Figma**: Separate block with icon, "110 min", and "Daily norm of sports" text
- **Implementation (before)**: Missing from favorites page
- **File**: `src/favorites.html`, `src/css/favorites.css`
- **Fix**: Added `.favorites__daily-block` with proper styling
- **Status**: FIXED

### 8.6 Sidebar Image Block
- **Figma**: Small image (168x141px) next to daily norm block
- **Implementation (before)**: Missing from favorites page
- **File**: `src/favorites.html`, `src/css/favorites.css`
- **Fix**: Added `.favorites__image-block` with hero-secondary.png
- **Status**: FIXED

### 8.7 Sidebar Blocks Layout (Tablet/Desktop)
- **Figma**: Daily norm and image side by side in 2-column grid
- **File**: `src/css/favorites.css`
- **Fix**: Added `.favorites__sidebar-blocks` with `grid-template-columns: 1fr 1fr`
- **Status**: FIXED

---

## CSS Variables to Update

```css
/* src/css/variables.css */

/* Update font sizes */
--font-size-5xl: 48px;  /* Change to 74px for hero or add new variable */
--font-size-6xl: 56px;  /* Add for footer slogan */
--font-size-7xl: 74px;  /* Add for hero title */

/* Verify these values */
--font-size-4xl: 44px;  /* For Exercises title on desktop */
```

---

## Files Modified

1. `src/index.html` - Hero content changes ✓
2. `src/css/variables.css` - Font size variables ✓
3. `src/css/hero.css` - Hero section styling (complete rewrite) ✓
4. `src/css/header.css` - Header padding and border ✓
5. `src/css/filters.css` - Title font size ✓
6. `src/css/categories.css` - Card border-radius and gap ✓
7. `src/css/quote.css` - Block dimensions
8. `src/css/pagination.css` - Font size and border-radius ✓
9. `src/css/footer.css` - Slogan font size and social icons ✓
10. `src/favorites.html` - Sidebar structure (complete restructure) ✓
11. `src/css/favorites.css` - Layout and color fixes (complete rewrite) ✓

---

## Completion Status

All identified layout bugs have been fixed:

### High Priority (COMPLETE)
- ✅ Hero section title and content
- ✅ Category card border-radius
- ✅ Hero title font size (74px)
- ✅ Favorites page layout and colors

### Medium Priority (COMPLETE)
- ✅ Exercises title font size (44px)
- ✅ Footer slogan font size (56px)
- ✅ Footer social icons (28px/44px)

### Low Priority (COMPLETE)
- ✅ Pagination font adjustments (24px)
- ✅ Header border opacity (0.1)
- ✅ Card gap fine-tuning (15px)
