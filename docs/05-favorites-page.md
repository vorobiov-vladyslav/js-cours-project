# Favorites Page (Сторінка улюблених)

## Загальний опис
Окремий маршрут застосунку (`/favorites.html`) зі списком збережених вправ.

---

## Структура сторінки (два основні блоки)

### Блок 1: Інформаційна секція (ліворуч)
- [ ] **Цитата дня** (Quote of the Day) - динамічно з backend/localStorage
- [ ] **Блок "110 min"** - інформаційне повідомлення про важливість щоденної фізичної активності тривалістю **щонайменше 110 хвилин**

### Блок 2: Перелік улюблених вправ (праворуч)
- [ ] Список вправ з localStorage
- [ ] Картки вправ у форматі Exercise Cards

---

## Цитата дня (Quote of the Day)

### Логіка кешування (та сама що на Home):
1. [ ] Перевірити дату в localStorage
2. [ ] Якщо дата **збігається з поточною** -> дані з localStorage (запит НЕ виконується)
3. [ ] Якщо дата **не збігається** -> запит на backend
4. [ ] Зберегти отримані дані разом з поточною датою

### localStorage key:
```javascript
const QUOTE_KEY = 'quote';
// Структура: { quote: "...", author: "...", date: "YYYY-MM-DD" }
```

---

## Картка вправи на Favorites

### Елементи шаблонної картки:
| Елемент | Опис |
|---------|------|
| Badge | "WORKOUT" badge |
| Rating | Рейтинг вправи + star icon |
| Title | Назва вправи + running icon |
| Burned calories | Калорії за **3 хвилини** виконання |
| Body Part | Частина тіла, яка задіюється |
| Target | Мета, на досягнення якої спрямована вправа |
| **Кнопка Start** | Відкриває модальне вікно з детальною інформацією |
| **Кнопка Delete** | Видаляє вправу зі списку улюблених |

### Кнопка Delete (іконка):
- [ ] Іконка **серце** (filled) або **смітник** (trash)
- [ ] **Видаляє відповідну вправу** з localStorage
- [ ] **Одразу оновлює DOM** (без перезавантаження сторінки)

---

## Порожній стан (Empty State)

### Якщо в localStorage не збережено жодної вправи:
- [ ] У відповідному блоці **візуалізувати повідомлення** користувачу
- [ ] Текст: "It appears that you haven't added any exercises to your favorites yet..."
- [ ] Можливо: посилання для переходу на Home

---

## localStorage

### Структура даних:
```javascript
// Ключ: 'favorites'
// Значення: масив об'єктів вправ
const favorites = [
  {
    _id: "64f389465ae26083f39b17a2",
    name: "air bike",
    bodyPart: "waist",
    target: "abs",
    equipment: "body weight",
    burnedCalories: 220,
    time: 3,
    rating: 4.5,
    gifUrl: "https://...",
    description: "..."
  },
  // ...
];

localStorage.setItem('favorites', JSON.stringify(favorites));
```

### Операції:
```javascript
// Отримати всі favorites
function getFavorites() {
  return JSON.parse(localStorage.getItem('favorites')) || [];
}

// Додати вправу
function addToFavorites(exercise) {
  const favorites = getFavorites();
  if (!favorites.find(f => f._id === exercise._id)) {
    favorites.push(exercise);
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }
}

// Видалити вправу
function removeFromFavorites(exerciseId) {
  const favorites = getFavorites();
  const updated = favorites.filter(f => f._id !== exerciseId);
  localStorage.setItem('favorites', JSON.stringify(updated));
  return updated;
}

// Перевірити чи вправа в favorites
function isFavorite(exerciseId) {
  const favorites = getFavorites();
  return favorites.some(f => f._id === exerciseId);
}
```

---

## Синхронізація та оновлення стану

### ВАЖЛИВО - DOM Update:
Усі події взаємодії з картками повинні бути реалізовані з урахуванням:
- [ ] **Повторної синхронізації localStorage** після видалення
- [ ] **Негайного оновлення DOM** (видалення картки повинно одразу оновлювати інтерфейс)

### Приклад видалення:
```javascript
function handleDeleteClick(exerciseId, cardElement) {
  // 1. Видалити з localStorage
  removeFromFavorites(exerciseId);

  // 2. Видалити з DOM
  cardElement.remove();

  // 3. Перевірити чи список порожній
  const favorites = getFavorites();
  if (favorites.length === 0) {
    showEmptyState();
  }
}
```

---

## Layout

### Grid:
| Device | Columns | Card Size |
|--------|---------|-----------|
| Mobile | 1 | 335x141px |
| Tablet | 2 | 342x141px |
| Desktop | 2 | 442x141px |

### Структура сторінки:
```
Desktop:
+-------------------+---------------------------+
| Quote + 110 min   | Exercise Cards Grid       |
| (left sidebar)    | [Card] [Card]             |
|                   | [Card] [Card]             |
+-------------------+---------------------------+

Mobile:
+---------------------------+
| Quote + 110 min           |
+---------------------------+
| [Card]                    |
| [Card]                    |
| [Card]                    |
+---------------------------+
```

---

## Пагінація
- [ ] Клієнтська пагінація (якщо багато вправ)
- [ ] Або показувати всі одразу (якщо кількість невелика)
- [ ] limit per page: ~8-10 карток

---

## Figma Node IDs

| Device | Node ID |
|--------|---------|
| Desktop | 49:3929 |
| Tablet | 83:3965 |
| Mobile | 88:10214 |
