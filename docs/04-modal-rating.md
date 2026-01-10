# Modal: Rating Form (Модальне вікно оцінки)

## Загальний опис
Модальне вікно з формою для оцінювання вправи. Відкривається при кліку на "Give a rating" у модальному вікні вправи.

**ВАЖЛИВО:** При натисканні на "Give a rating" основне модальне вікно вправи **автоматично закривається**, а користувачу відображається це нове модальне вікно з формою оцінки.

---

## Розміри (з Figma)

| Device | Modal Size |
|--------|------------|
| Desktop | 430x412px |
| Tablet | 430x412px |
| Mobile | 335x(auto) |

---

## Структура форми

### Елементи:
- [ ] **Кнопка закриття (X)**: 28x28px, top-right
- [ ] **Поточний рейтинг**: числове значення (великим шрифтом)
- [ ] **Перелік варіантів рейтингу**: radio buttons у вигляді зірок (5 зірок, 24x24px кожна)
- [ ] **Поле для email**: обов'язкове до заповнення (350x48px)
- [ ] **Textarea для коментаря**: опціонально (350x106px)
- [ ] **Кнопка "Send"**: `type="submit"` (350x48px)

### Візуальна структура:
```
+-----------------------------+
| [X]                         |
|                             |
|          4.0                |
|    ★ ★ ★ ★ ☆               |
|                             |
|  +------------------------+ |
|  | Email                  | |
|  +------------------------+ |
|                             |
|  +------------------------+ |
|  | Your comment...        | |
|  |                        | |
|  +------------------------+ |
|                             |
|  [        Send            ] |
+-----------------------------+
```

---

## Валідація Email (ОБОВ'ЯЗКОВО)

### Регулярний вираз:
```javascript
const emailRegex = /^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
```

### HTML pattern attribute:
```html
<input
  type="email"
  pattern="^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$"
  required
>
```

### Приклади валідних email:
- `user@domain.com` ✓
- `user.name@domain.ua` ✓
- `test@company.org` ✓

### Приклади невалідних email:
- `user@domain` ✗ (без домену верхнього рівня)
- `@domain.com` ✗ (без локальної частини)
- `user@.com` ✗ (без назви домену)
- `user..name@domain.com` ✗ (подвійна крапка)

---

## API Endpoint

```
PATCH /exercises/{exerciseId}/rating

Body (JSON):
{
  "rate": 5,           // number 1-5
  "email": "user@example.com",
  "review": "Great exercise!" // optional
}
```

---

## Функціональність

### При Submit:
1. [ ] Клієнтська валідація email згідно regex
2. [ ] Якщо невалідний email -> показати помилку, НЕ відправляти
3. [ ] Якщо валідний -> HTTP PATCH запит на backend
4. [ ] **При успішній відповіді**:
   - Модальне вікно оцінки закривається
   - Модальне вікно вправи **відновлюється на екрані**
5. [ ] **При помилці від backend**:
   - Повідомлення від backend виводиться як **користувацька нотифікація**
   - Варіанти відображення: `toast`, `alert`, або `inline-message`

### Приклад обробки:
```javascript
async function submitRating(exerciseId, data) {
  try {
    const response = await fetch(`/api/exercises/${exerciseId}/rating`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const error = await response.json();
      showNotification(error.message, 'error'); // toast/alert
      return;
    }

    closeRatingModal();
    reopenExerciseModal(); // Повернути модальне вікно вправи!

  } catch (error) {
    showNotification('Network error. Please try again.', 'error');
  }
}
```

---

## Закриття модального вікна

### Способи закриття (ОБОВ'ЯЗКОВО всі три):
- [ ] Клік на кнопку закриття (іконка X)
- [ ] Натискання клавіші `Escape`
- [ ] Клік по backdrop (фоновій області)

### ⚠️ Event Listeners Cleanup (КРИТИЧНО!)
Перед закриттям **ОБОВ'ЯЗКОВО** зняти всі призначені слухачі подій для запобігання витокам пам'яті.

### При закритті без Submit:
- Закрити модальне вікно оцінки
- **НЕ повертати** модальне вікно вправи (користувач явно закрив)

---

## Figma Node IDs

| Device | Node ID |
|--------|---------|
| Desktop | 3221:1460 |
| Tablet | 3221:3146 |
| Mobile | 3221:4794 |

---

## HTML Structure

```html
<div class="modal-backdrop" data-modal-close>
  <div class="modal modal-rating" role="dialog" aria-modal="true" aria-labelledby="rating-title">
    <button class="modal__close" type="button" aria-label="Close modal">
      <svg><!-- x icon --></svg>
    </button>

    <form class="rating-form" novalidate>
      <h2 id="rating-title" class="rating-form__title">
        <span class="rating-form__value">4.0</span>
      </h2>

      <fieldset class="rating-form__stars">
        <legend class="visually-hidden">Select rating</legend>
        <input type="radio" name="rate" value="1" id="star-1">
        <label for="star-1" aria-label="1 star">★</label>
        <!-- ... more stars -->
      </fieldset>

      <div class="rating-form__field">
        <input
          type="email"
          name="email"
          placeholder="Email"
          pattern="^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$"
          required
        >
      </div>

      <div class="rating-form__field">
        <textarea
          name="review"
          placeholder="Your comment"
          rows="4"
        ></textarea>
      </div>

      <button type="submit" class="btn rating-form__submit">
        Send
      </button>
    </form>
  </div>
</div>
```

---

## Accessibility (a11y)

- [ ] `role="dialog"` на контейнері
- [ ] `aria-modal="true"`
- [ ] `aria-labelledby` pointing to title
- [ ] Focus trap всередині модального вікна
- [ ] Star rating accessible via keyboard
- [ ] Form validation feedback announced by screen readers
