# Header (Шапка сайту)

## Загальний опис
Універсальний навігаційний компонент, що адаптивно змінюється залежно від типу пристрою.

---

## Breakpoints

| Device | Width | Header Height |
|--------|-------|---------------|
| Mobile | 375px | 32px (+ 20px padding top) |
| Tablet | 768px | 52px (+ 24px padding top) |
| Desktop | 1440px | 52px (+ 28px padding top) |

---

## Mobile (375px)

### Структура
```
[Logo 132x24] .......................... [Burger 32x32]
```

### Елементи
- **Logo**: 132x24px, clickable -> Home
- **Burger icon**: 32x32px (align-justify icon)
- **Padding**: 20px horizontal

### Burger Menu (Full-screen overlay)
- Займає 100vh
- Logo at top
- Navigation links: Home, Favorites
- Social icons at bottom (144x40px)
- Close button (x icon)

---

## Tablet (768px)

### Структура
```
[Logo 132x24] ... [Menu Container 233x52] ... [Socials 156x44]
```

### Елементи
- **Logo**: 132x24px
- **Menu container**: 233x52px with rounded background
  - Home link: 68x36px (active state with background)
  - Favorites link
- **Socials**: 156x44px
  - 3 icons, each 44x44px
  - Gap: 56px between icons
  - Icon size inside: 28x28px
- **Padding**: 32px horizontal

---

## Desktop (1440px)

### Структура
```
[Logo 132x24] ... [Menu Container 265x52] ... [Socials 156x44]
```

### Елементи
Same as Tablet, but:
- **Menu container**: 265x52px (slightly wider)
- **Padding**: 32px horizontal

---

## Навігація

| Елемент | Дія |
|---------|-----|
| Logo click | Navigate to Home (`/` або `/index.html`) |
| Home link | Navigate to Home |
| Favorites link | Navigate to Favorites (`/favorites.html`) |

### Active State
- Home active: background highlight + rounded corners
- Favorites active: background highlight (on Favorites page)

---

## Соціальні мережі

### Список
| Платформа | URL | Icon |
|-----------|-----|------|
| Facebook | https://www.facebook.com/goITclub/ | `icons/facebook.svg` |
| Instagram | https://www.instagram.com/goitclub/ | `icons/instagram.svg` |
| YouTube | https://www.youtube.com/c/GoIT | `icons/youtube.svg` |

### HTML Structure
```html
<ul class="socials">
  <li class="socials__item">
    <a href="https://www.facebook.com/goITclub/"
       target="_blank"
       rel="noopener noreferrer"
       aria-label="Facebook">
      <svg><!-- facebook icon --></svg>
    </a>
  </li>
  <!-- ... -->
</ul>
```

### Розміри
| Device | Container | Icon Box | Icon |
|--------|-----------|----------|------|
| Mobile | 144x40px | 40x40px | 24x24px |
| Tablet/Desktop | 156x44px | 44x44px | 28x28px |

---

## Доступність (a11y) - ОБОВ'ЯЗКОВО

- [ ] Посилання доступні з клавіатури (Tab navigation)
- [ ] `aria-label` для SVG-іконок соціальних мереж (обов'язково!)
- [ ] Burger button: `aria-expanded`, `aria-controls`
- [ ] Mobile menu: proper focus trap
- [ ] Альтернативний текст для іконок у межах SVG
- [ ] Соціальні посилання повинні відповідати критеріям адаптивної верстки та стандартам доступності

### Вимоги до SVG іконок:
```html
<!-- Приклад доступної SVG іконки -->
<a href="..." aria-label="Перейти на Facebook GoIT">
  <svg aria-hidden="true" focusable="false">
    <!-- icon path -->
  </svg>
</a>
```

---

## CSS Classes (proposed)

```css
.header {}
.header__container {}
.header__logo {}
.header__nav {}
.header__menu {}
.header__menu-link {}
.header__menu-link--active {}
.header__burger {}
.header__socials {}

/* Mobile menu */
.mobile-menu {}
.mobile-menu--open {}
.mobile-menu__backdrop {}
.mobile-menu__content {}
.mobile-menu__close {}
```

---

## JavaScript Events

| Event | Action |
|-------|--------|
| Burger click | Toggle mobile menu |
| Menu link click | Close menu, navigate |
| Escape key | Close mobile menu |
| Backdrop click | Close mobile menu |
| Window resize | Close menu if viewport > mobile |

---

## Figma Node IDs

- Desktop header: part of `2:186`
- Tablet header: `83:2566`
- Mobile header: `87:4806`
- Mobile menu: `120:18016`
