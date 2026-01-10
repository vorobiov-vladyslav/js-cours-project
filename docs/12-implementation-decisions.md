# Implementation Decisions

Рішення прийняті перед початком імплементації.

---

## 1. API
- ✅ Структура відповідей отримана з реального API
- ✅ Документація оновлена в `07-api.md`
- ⚠️ **Увага**: `imgURL` (filters) vs `gifUrl` (exercises) — різний регістр!

---

## 2. Loading States
**Рішення:** Показувати індикатор завантаження для всіх запитів:
- [ ] Завантаження категорій (filters)
- [ ] Завантаження вправ (exercises)
- [ ] Відправка форми rating
- [ ] Відправка форми subscription

**Реалізація:** CSS spinner або skeleton loader

---

## 3. Error Messages
**Рішення:** Комбінація свого тексту + деталі від сервера

```javascript
// Приклад
function showError(serverMessage) {
  const userMessage = 'Щось пішло не так. Спробуйте ще раз.';
  showNotification(`${userMessage} (${serverMessage})`, 'error');
}
```

---

## 4. Pagination UI
**Рішення:** Числові кнопки + стрілки prev/next

```
[←] [1] [2] [3] ... [10] [→]
```

- Стрілки disabled коли на першій/останній сторінці
- Показувати `...` якщо багато сторінок

---

## 5. Mobile Menu
**Рішення:** Автоматичне закриття при навігації

```javascript
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    closeMobileMenu();
    // Navigation happens naturally via href
  });
});
```

---

## 6. Quote Block Position
**Рішення:** Слідувати макету Figma

- **Home:** Quote блок в сітці з категоріями (ліворуч)
- **Favorites:** Quote блок окремо (sidebar)

---

## 7. Project Structure
**Рішення:** Стандартна структура vanilla-app-template (без змін)

```
src/
├── css/
│   └── styles.css (+ можливо partials)
├── img/
│   ├── icons/
│   └── hero/
├── partials/
│   ├── header.html
│   └── footer.html
├── public/
├── index.html
├── favorites.html
└── main.js
```

---

## 8. CSS Organization
**Рішення:** На розсуд розробника

Планую використати:
- CSS custom properties (variables) для design tokens
- Логічне групування (base, components, layout, utilities)
- BEM naming convention

---

## 9. Multi-page vs SPA
**Рішення:** Multi-page (окремі HTML файли)

- `index.html` — Home page
- `favorites.html` — Favorites page
- Спільні partials: header, footer
- Спільний JS через ES modules

**Причини:**
- Відповідає структурі vanilla-app-template
- Простіше без фреймворків
- "Окремий маршрут" = окремий HTML файл

---

## Summary

| Питання | Рішення |
|---------|---------|
| Loading states | ✅ Для всіх запитів |
| Error messages | Свій текст + server message |
| Pagination | Числа + prev/next стрілки |
| Mobile menu | Авто-закриття при навігації |
| Quote position | По макету Figma |
| Project structure | vanilla-app-template (без змін) |
| CSS | На розсуд, BEM |
| Architecture | Multi-page (2 HTML файли) |
