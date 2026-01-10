# localStorage Management

## Ключі та структури даних

### 1. Favorites (Улюблені вправи)

**Ключ:** `favorites`

**Структура:**
```javascript
// Array of exercise objects
[
  {
    _id: "64f389465ae26083f39b17a1",
    bodyPart: "back",
    equipment: "cable",
    gifUrl: "https://ftp.goit.study/img/power-pulse/gifs/0007.gif",
    name: "alternate lateral pulldown",
    target: "lats",
    description: "This is a great exercise for...",
    rating: 4.5,
    burnedCalories: 250,
    time: 3,
    popularity: 100
  },
  // ... more exercises
]
```

**Операції:**
```javascript
// Get all favorites
const getFavorites = () => {
  return JSON.parse(localStorage.getItem('favorites')) || [];
};

// Add to favorites
const addToFavorites = (exercise) => {
  const favorites = getFavorites();
  if (!favorites.find(item => item._id === exercise._id)) {
    favorites.push(exercise);
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }
};

// Remove from favorites
const removeFromFavorites = (exerciseId) => {
  const favorites = getFavorites();
  const updated = favorites.filter(item => item._id !== exerciseId);
  localStorage.setItem('favorites', JSON.stringify(updated));
};

// Check if in favorites
const isInFavorites = (exerciseId) => {
  const favorites = getFavorites();
  return favorites.some(item => item._id === exerciseId);
};
```

---

### 2. Quote of the Day (Цитата дня)

**Ключ:** `quoteOfTheDay`

**Структура:**
```javascript
{
  quote: "The only bad workout is the one that didn't happen.",
  author: "Unknown",
  date: "2024-01-15" // YYYY-MM-DD format
}
```

**Операції:**
```javascript
// Get today's date in YYYY-MM-DD format
const getTodayDate = () => {
  return new Date().toISOString().split('T')[0];
};

// Check if quote is from today
const isQuoteFromToday = () => {
  const stored = JSON.parse(localStorage.getItem('quoteOfTheDay'));
  if (!stored) return false;
  return stored.date === getTodayDate();
};

// Get stored quote
const getStoredQuote = () => {
  return JSON.parse(localStorage.getItem('quoteOfTheDay'));
};

// Save quote with today's date
const saveQuote = (quoteData) => {
  const dataToSave = {
    ...quoteData,
    date: getTodayDate()
  };
  localStorage.setItem('quoteOfTheDay', JSON.stringify(dataToSave));
};
```

---

## Валідація даних

### При читанні:
- [ ] Перевіряти наявність ключа
- [ ] Обробляти JSON.parse помилки (try/catch)
- [ ] Повертати значення за замовчуванням при помилці

### При записі:
- [ ] Валідувати структуру даних перед збереженням
- [ ] Обробляти quota exceeded помилки

---

## Синхронізація між вкладками (опціонально)

```javascript
// Listen for storage changes from other tabs
window.addEventListener('storage', (event) => {
  if (event.key === 'favorites') {
    // Update UI with new favorites
    updateFavoritesUI();
  }
});
```

---

## Очищення даних

```javascript
// Clear specific key
localStorage.removeItem('favorites');

// Clear all app data
const clearAppData = () => {
  localStorage.removeItem('favorites');
  localStorage.removeItem('quoteOfTheDay');
};
```
