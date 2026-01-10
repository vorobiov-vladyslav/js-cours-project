# Project Structure (Пропонована)

```
src/
├── index.html              # Home page
├── favorites.html          # Favorites page
├── main.js                 # Entry point
│
├── css/
│   ├── base.css            # Base styles, variables
│   ├── reset.css           # CSS reset
│   ├── container.css       # Container styles
│   ├── header.css          # Header styles
│   ├── footer.css          # Footer styles
│   ├── hero.css            # Hero section styles
│   ├── filters.css         # Filters panel styles
│   ├── categories.css      # Categories grid styles
│   ├── exercises.css       # Exercises grid styles
│   ├── exercise-card.css   # Exercise card styles
│   ├── modal.css           # Modal styles
│   ├── quote.css           # Quote section styles
│   ├── pagination.css      # Pagination styles
│   ├── favorites.css       # Favorites page styles
│   └── styles.css          # Main import file
│
├── js/
│   ├── api/
│   │   ├── api.js          # Base API configuration
│   │   ├── filters.js      # Filters API calls
│   │   ├── exercises.js    # Exercises API calls
│   │   ├── quote.js        # Quote API calls
│   │   └── subscription.js # Subscription API calls
│   │
│   ├── components/
│   │   ├── header.js       # Header functionality
│   │   ├── burger-menu.js  # Burger menu logic
│   │   ├── filters.js      # Filters panel logic
│   │   ├── categories.js   # Categories rendering
│   │   ├── exercises.js    # Exercises rendering
│   │   ├── exercise-card.js # Exercise card component
│   │   ├── modal.js        # Modal base functionality
│   │   ├── modal-exercise.js # Exercise modal
│   │   ├── modal-rating.js # Rating modal
│   │   ├── pagination.js   # Pagination component
│   │   ├── quote.js        # Quote component
│   │   ├── search.js       # Search functionality
│   │   └── subscription.js # Subscription form
│   │
│   ├── pages/
│   │   ├── home.js         # Home page initialization
│   │   └── favorites.js    # Favorites page initialization
│   │
│   ├── utils/
│   │   ├── storage.js      # localStorage helpers
│   │   ├── validation.js   # Validation functions
│   │   ├── date.js         # Date utilities
│   │   └── notifications.js # Toast/notification helpers
│   │
│   └── constants.js        # Constants (API URL, keys, etc.)
│
├── partials/
│   ├── header.html         # Header partial
│   └── footer.html         # Footer partial
│
├── img/
│   ├── logo.svg
│   ├── sprite.svg          # SVG sprite for icons
│   ├── hero/               # Hero images
│   └── ...
│
└── public/
    └── favicon.svg
```

---

## Альтернативна структура (Feature-based)

```
src/
├── js/
│   ├── features/
│   │   ├── filters/
│   │   │   ├── filters-api.js
│   │   │   ├── filters-ui.js
│   │   │   └── index.js
│   │   │
│   │   ├── exercises/
│   │   │   ├── exercises-api.js
│   │   │   ├── exercises-ui.js
│   │   │   ├── exercise-card.js
│   │   │   └── index.js
│   │   │
│   │   ├── modal/
│   │   │   ├── modal-base.js
│   │   │   ├── modal-exercise.js
│   │   │   ├── modal-rating.js
│   │   │   └── index.js
│   │   │
│   │   ├── favorites/
│   │   │   ├── favorites-storage.js
│   │   │   ├── favorites-ui.js
│   │   │   └── index.js
│   │   │
│   │   └── quote/
│   │       ├── quote-api.js
│   │       ├── quote-ui.js
│   │       └── index.js
│   │
│   ├── shared/
│   │   ├── api.js
│   │   ├── storage.js
│   │   ├── validation.js
│   │   └── notifications.js
│   │
│   └── main.js
```

---

## Вибір підходу

### Рекомендація: Component-based структура (перший варіант)
- Простіше для початківців
- Чіткий поділ API / Components / Utils
- Легше навігація по файлах

---

## Важливі файли

### constants.js
```javascript
export const API_BASE_URL = 'https://your-energy.b.goit.study/api';

export const STORAGE_KEYS = {
  FAVORITES: 'favorites',
  QUOTE: 'quoteOfTheDay'
};

export const FILTERS = {
  MUSCLES: 'Muscles',
  BODY_PARTS: 'Body parts',
  EQUIPMENT: 'Equipment'
};

export const DEFAULT_FILTER = FILTERS.MUSCLES;

export const PAGINATION = {
  CATEGORIES_LIMIT: 12,
  EXERCISES_LIMIT: 10
};
```
