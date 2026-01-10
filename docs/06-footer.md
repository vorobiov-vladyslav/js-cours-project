# Footer (Підвал сайту)

## Загальний опис
Постійний елемент інтерфейсу, що відображається на **всіх сторінках** застосунку.

---

## Структура (4 обов'язкові складові)

### 1. Логотип компанії
- [ ] **Клікабельний елемент** -> перенаправляє на головну сторінку
- [ ] Адаптивні розміри: `object-fit: contain` або медіа-запити
- [ ] Змінює розміри залежно від ширини viewport

### 2. Соціальні мережі
- [ ] **Семантичний список `<ul>`**
- [ ] SVG-іконки відповідно до брендування платформ
- [ ] Атрибути: `target="_blank"` та `rel="noopener noreferrer"`
- [ ] **`aria-label`** для доступності іконок (ОБОВ'ЯЗКОВО)

#### Посилання:
| Платформа | URL | Icon |
|-----------|-----|------|
| Facebook | https://www.facebook.com/goITclub/ | `facebook.svg` |
| Instagram | https://www.instagram.com/goitclub/ | `instagram-outer.svg` + `instagram-dot.svg` |
| YouTube | https://www.youtube.com/c/GoIT | `youtube.svg` |

### 3. Слоган компанії
- [ ] **Статичний текстовий елемент**
- [ ] Текст: "Transforming your **body** shape with us" (слово "body" - italic)
- [ ] Комунікативна функція - підкреслює місію або цінності продукту

### 4. Форма підписки на email-розсилку
- [ ] Поле введення email-адреси
- [ ] Кнопка **"Send"** (Subscribe)
- [ ] Повідомлення про результат (успіх/помилка)

---

## Форма підписки

### Структура форми:
```html
<form class="footer-form" novalidate>
  <input
    type="email"
    name="email"
    placeholder="Email"
    pattern="^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$"
    required
  >
  <button type="submit" class="footer-form__btn">Send</button>
</form>
```

### Валідація Email (ОБОВ'ЯЗКОВО)

#### Регулярний вираз:
```javascript
const emailRegex = /^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
```

#### Клієнтська валідація:
```javascript
function validateEmail(email) {
  const regex = /^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
  return regex.test(email);
}
```

### API Endpoint
```
POST https://your-energy.b.goit.study/api/subscription

Headers:
  Content-Type: application/json

Body:
{
  "email": "user@example.com"
}
```

### Обробка відповіді

#### При успішній відповіді:
1. [ ] Відобразити **підтвердження підписки** (success notification)
2. [ ] **Очистити форму** (reset input)

#### При помилці від backend:
1. [ ] Відобразити **нотифікацію з текстом помилки**
2. [ ] Можливі помилки:
   - Повторна підписка (email вже підписаний)
   - Невалідний email
   - Серверна помилка

### Приклад обробки:
```javascript
async function handleSubscribe(event) {
  event.preventDefault();

  const email = form.elements.email.value.trim();

  // 1. Клієнтська валідація
  if (!validateEmail(email)) {
    showNotification('Please enter a valid email address', 'error');
    return;
  }

  try {
    // 2. Запит на backend
    const response = await fetch('https://your-energy.b.goit.study/api/subscription', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });

    if (!response.ok) {
      const error = await response.json();
      showNotification(error.message, 'error');
      return;
    }

    // 3. Успіх
    showNotification('Subscription successful!', 'success');
    form.reset();

  } catch (error) {
    showNotification('Network error. Please try again.', 'error');
  }
}
```

---

## Адаптивність

### Breakpoints:

| Device | Height | Layout |
|--------|--------|--------|
| Mobile | 590px | Vertical (single column) |
| Tablet | 534px | Two-column |
| Desktop | 328px | Three-column |

### Mobile (375px):
```
+---------------------------+
| [Logo]                    |
| [Social icons]            |
+---------------------------+
| Slogan text               |
+---------------------------+
| Subscribe form            |
| [Email input]             |
| [Send button]             |
+---------------------------+
| Copyright | Links | Year  |
+---------------------------+
```

### Tablet (768px):
```
+---------------------------+---------------------------+
| [Logo]                    | Slogan                    |
| [Social icons]            | [Subscribe form]          |
+---------------------------+---------------------------+
| Copyright                           | Links | Year   |
+------------------------------------------------------|
```

### Desktop (1440px):
```
+-------------+---------------------------+-------------+
| [Logo]      | Slogan                    | Subscribe   |
| [Socials]   |                           | form        |
+-------------+---------------------------+-------------+
| Copyright                 | Links       | Year        |
+---------------------------------------------------------+
```

### Розміри елементів:

| Element | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| Logo | 132x24px | 132x24px | 132x24px |
| Social container | 144x40px | 156x44px | 156x44px |
| Social icon box | 40x40px | 44x44px | 44x44px |
| Social icon | 24x24px | 28x28px | 28x28px |
| Input | 335x42px | 352x48px | 352x48px |
| Button | 335x42px | 352x48px | 352x48px |

---

## HTML Structure

```html
<footer class="footer">
  <div class="container">
    <div class="footer__top">
      <!-- Logo -->
      <a href="/" class="footer__logo" aria-label="Your Energy - Home">
        <svg><!-- logo icon --></svg>
      </a>

      <!-- Social links -->
      <ul class="footer__socials socials">
        <li class="socials__item">
          <a
            href="https://www.facebook.com/goITclub/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GoIT Facebook page"
          >
            <svg aria-hidden="true"><!-- facebook icon --></svg>
          </a>
        </li>
        <li class="socials__item">
          <a
            href="https://www.instagram.com/goitclub/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GoIT Instagram page"
          >
            <svg aria-hidden="true"><!-- instagram icon --></svg>
          </a>
        </li>
        <li class="socials__item">
          <a
            href="https://www.youtube.com/c/GoIT"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GoIT YouTube channel"
          >
            <svg aria-hidden="true"><!-- youtube icon --></svg>
          </a>
        </li>
      </ul>

      <!-- Slogan -->
      <p class="footer__slogan">
        Transforming your <em>body</em> shape with us
      </p>

      <!-- Subscribe form -->
      <div class="footer__subscribe">
        <p class="footer__subscribe-title">Subscribe and learn about new exercises!</p>
        <form class="footer-form" novalidate>
          <input
            type="email"
            name="email"
            class="footer-form__input"
            placeholder="Email"
            required
          >
          <button type="submit" class="footer-form__btn">Send</button>
        </form>
      </div>
    </div>

    <div class="footer__bottom">
      <p class="footer__copyright">Your Energy. All rights reserved.</p>
      <div class="footer__links">
        <a href="#">Privacy Policy</a>
        <span>/</span>
        <a href="#">Terms of Service</a>
      </div>
      <p class="footer__year">&copy;2023</p>
    </div>
  </div>
</footer>
```

---

## Accessibility (a11y)

- [ ] `aria-label` для всіх іконок соціальних мереж (ОБОВ'ЯЗКОВО)
- [ ] `aria-hidden="true"` на декоративних SVG всередині посилань
- [ ] Фокус-стани для інтерактивних елементів
- [ ] Повідомлення про успіх/помилку доступні для screen readers
- [ ] Form input має видиму label або aria-label

---

## Figma Node IDs

| Device | Node ID |
|--------|---------|
| Desktop | 57:5324 |
| Tablet | 83:4210 |
| Mobile | 87:6678 |
