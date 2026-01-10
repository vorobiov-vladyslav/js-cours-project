# Modal: Exercise Details

## Загальний опис
Модальне вікно з детальною інформацією про вправу. Відкривається при натисканні кнопки "Start" на картці вправи.

---

## Розміри (з Figma)

| Device | Modal Size | GIF Size |
|--------|------------|----------|
| Desktop | 708x486px | 270x259px |
| Tablet | 704x486px | 270x259px |
| Mobile | 335x825px | 295x259px (full width) |

---

## Структура (Desktop/Tablet)

```
+--------------------------------------------------+
| [X close button]                                  |
|                                                   |
| +----------+  Exercise Name                       |
| |          |  4.5 ★★★★★                          |
| |   GIF    |  --------------------------------    |
| |  Video   |  Target: abs | Body: waist          |
| |          |  Equipment: body | Time: 3 min      |
| +----------+  Popularity: 85%                     |
|               --------------------------------    |
|               Description text...                 |
|                                                   |
|     [Add to favorites ♡]  [Give a rating]        |
+--------------------------------------------------+
```

---

## Структура (Mobile)

```
+---------------------------+
| [X]                       |
|                           |
| +----------------------+  |
| |                      |  |
| |        GIF           |  |
| |       Video          |  |
| |                      |  |
| +----------------------+  |
|                           |
| Exercise Name             |
| 4.5 ★★★★★                |
| -------------------------  |
| Target: abs               |
| Body part: waist          |
| Equipment: body weight    |
| Time: 3 min               |
| Popularity: 85%           |
| -------------------------  |
| Description text...       |
|                           |
| [Add to favorites ♡]      |
| [Give a rating]           |
+---------------------------+
```

---

## Елементи

### Close Button
- Position: top-right (16px from edge)
- Size: 28x28px
- Icon: X

### GIF/Video
- Desktop/Tablet: 270x259px (left side)
- Mobile: full width (295x259px)
- **Відеозапис з прикладом виконання вправи** (за наявності посилання в об'єкті вправи)
- Fallback image if no video URL in exercise object

### Rating Display
- Number (e.g., "4.5")
- 5 star icons (18x18px each)
- Gap: 2px between stars

### Info Grid
| Field | Label | Value Example |
|-------|-------|---------------|
| Target | "Target" | "Abs" |
| Body part | "Body part" | "Waist" |
| Equipment | "Equipment" | "Body weight" |
| Burned calories | "Burned calories" | "220 / 3 min" |
| Popularity | "Popular" | "85%" (у відсотках або абсолютному значенні) |

### Description
- Full text description of exercise
- Max height with scroll if needed

### Action Buttons
| Button | Size | Icon |
|--------|------|------|
| Add to favorites | 194x48px | Heart icon (20x20px) |
| Give a rating | 141x48px | None |

---

## Функціональність

### Add to Favorites
1. Check if exercise already in localStorage
2. If not in favorites:
   - Add to localStorage
   - Update button text to "Remove from favorites"
   - Update heart icon (filled)
3. If already in favorites:
   - Remove from localStorage
   - Update button text to "Add to favorites"
   - Update heart icon (outline)

### Give a Rating
1. Close current modal
2. Open Rating modal
3. Pass exercise ID and name

---

## Закриття модального вікна

### Способи закриття (ОБОВ'ЯЗКОВО всі три):
| Event | Action |
|-------|--------|
| Click X button | Закриття по кнопці хрестика |
| Press Escape | Закриття по клавіші Escape |
| Click backdrop | Закриття по кліку на фоновій області |

### ⚠️ Cleanup on Close (КРИТИЧНО!)
Усім подіям закриття **ПОВИННО передувати зняття усіх призначених слухачів подій**, щоб запобігти:
- Витокам пам'яті (memory leaks)
- Некоректній поведінці при повторному відкритті модального вікна

```javascript
// Приклад правильного cleanup
function closeModal() {
  // 1. Remove event listeners
  document.removeEventListener('keydown', handleEscape);
  backdrop.removeEventListener('click', handleBackdropClick);

  // 2. Reset body scroll
  document.body.style.overflow = '';

  // 3. Hide modal
  modal.classList.remove('is-open');

  // 4. Return focus to trigger element
  triggerElement.focus();
}
```

---

## API Data

```javascript
// GET /exercises/{id}
{
  "_id": "64f389465ae26083f39b17a2",
  "bodyPart": "waist",
  "equipment": "body weight",
  "gifUrl": "https://example.com/exercise.gif",
  "name": "air bike",
  "target": "abs",
  "description": "This is a great exercise...",
  "rating": 4.5,
  "burnedCalories": 220,
  "time": 3,
  "popularity": 85
}
```

---

## HTML Structure

```html
<div class="modal-backdrop" data-modal-close>
  <div class="modal modal-exercise">
    <button class="modal__close" type="button" aria-label="Close modal">
      <svg><!-- x icon --></svg>
    </button>

    <div class="modal-exercise__content">
      <div class="modal-exercise__media">
        <img src="" alt="Exercise demonstration" class="modal-exercise__gif">
      </div>

      <div class="modal-exercise__info">
        <h2 class="modal-exercise__title"></h2>

        <div class="modal-exercise__rating">
          <span class="modal-exercise__rating-value"></span>
          <div class="modal-exercise__stars">
            <!-- 5 star icons -->
          </div>
        </div>

        <ul class="modal-exercise__details">
          <li><span>Target</span><span></span></li>
          <li><span>Body part</span><span></span></li>
          <li><span>Equipment</span><span></span></li>
          <li><span>Time</span><span></span></li>
          <li><span>Popularity</span><span></span></li>
        </ul>

        <p class="modal-exercise__description"></p>

        <div class="modal-exercise__actions">
          <button class="btn btn--favorites" type="button">
            Add to favorites
            <svg><!-- heart icon --></svg>
          </button>
          <button class="btn btn--rating" type="button">
            Give a rating
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## CSS Classes

```css
.modal-backdrop {}
.modal-backdrop--visible {}

.modal {}
.modal--visible {}
.modal__close {}

.modal-exercise {}
.modal-exercise__content {}
.modal-exercise__media {}
.modal-exercise__gif {}
.modal-exercise__info {}
.modal-exercise__title {}
.modal-exercise__rating {}
.modal-exercise__rating-value {}
.modal-exercise__stars {}
.modal-exercise__details {}
.modal-exercise__description {}
.modal-exercise__actions {}

.btn--favorites {}
.btn--favorites--active {}
.btn--rating {}
```

---

## Accessibility (a11y)

- [ ] `role="dialog"` або `<dialog>` елемент
- [ ] `aria-modal="true"`
- [ ] `aria-labelledby` pointing to title
- [ ] Focus trap всередині модального вікна
- [ ] Повернення фокусу на trigger-елемент при закритті
- [ ] Body scroll lock when open

---

## Figma Node IDs

| Device | Node ID |
|--------|---------|
| Desktop | 3221:895 (popup content) |
| Tablet | 3221:2588 |
| Mobile | 3221:4307 |
