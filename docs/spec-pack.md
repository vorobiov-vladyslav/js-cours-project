# Your Energy — Spec Pack (Markdown files)

> This canvas contains all specification files in one place.
> Copy each section into its own file using the `FILE:` headers.

---

## FILE: README.md

# Your Energy – курсова робота

## Опис проєкту

«Your Energy» — односторінковий застосунок (SPA), створений у межах курсової роботи з дисципліни “Основи веброзробки (JavaScript)”. Мета — реалізувати веб‑додаток для пошуку та перегляду спортивних вправ за допомогою фільтрів (м’язи, частини тіла, обладнання), перегляду детальної інформації про вправу, виставлення рейтингу та ведення переліку обраних вправ/щоденника. Проєкт має відповідати API та дизайн‑макету, використовувати ванільний JavaScript і дотримуватися технічних вимог.

## Вихідні ресурси

* **Swagger‑документація API** – [https://your-energy.b.goit.study/api-docs/#/](https://your-energy.b.goit.study/api-docs/#/)
* **Макет у Figma** – [https://www.figma.com/file/1ifqGcQBIzMoc21yIqyV5q/Your-energy](https://www.figma.com/file/1ifqGcQBIzMoc21yIqyV5q/Your-energy)
* **Критерії прийняття** (TECH) – документ з 15 пунктами.

## Технології та обмеження

* **Мова:** ванільний JavaScript (ES6+).
* **Збірка:** Vite (не змінювати).
* **Стилізація:** CSS, modern‑normalize, `@font-face`.
* **Структура файлів:** шаблонна структура з `img/`, `partials/`, `public/`, `index.html`, `main.js`, `page-2.html`, `page-3.html`, `package.json`, `vite.config.js`.
* **Заборонено:** React/Vue/Angular, зміна структури, нестандартні фреймворки.

## Запуск проєкту

```bash
npm install
npm run dev
```

## Збірка

```bash
npm run build
```

## Деплой

Фінальна версія проєкту має бути задеплоєна на GitHub Pages (гілка `gh-pages`).

---

## FILE: context.md

# Контекст та навігація застосунку

## Загальний опис

Застосунок «Your Energy» надає можливість шукати вправи за категоріями, переглядати деталі, виставляти рейтинг, вести Favorites та Diary.

## Структура сторінок

* **Home / Exercises List** — список вправ, фільтри, пагінація.
* **Exercise Detail** — сторінка детальної вправи `/exercises/{id}`.
* **Filters** — `/filters?filter=Muscles|Body parts|Equipment`.
* **Favorites** — локальний список.
* **Diary** — локальні записи (або API за наявності).
* **Pop-ups** — модалки для фільтрів/підтверджень.

## Ролі

Авторизація не потрібна.

---

## FILE: requirements.md

# Функціональні вимоги

## 1. Завантаження списку вправ

* GET `/exercises` при старті.
* Відображати картки, пагінація.

## 2. Фільтрація

* Типи: Muscles / Body parts / Equipment.
* GET `/filters` для значень.
* Повторний GET `/exercises` з параметрами.

## 3. Детальна сторінка

* GET `/exercises/{id}`.
* Показувати опис, інструкції, відео/GIF, атрибути.

## 4. Rating

* PATCH `/exercises/{id}/rating` body `{ rating: 1..5 }`.

## 5. Favorites

* Додавання/видалення.
* LocalStorage.

## 6. Diary

* Додавання запису (дата/час/повторення).
* Редагування/видалення.

## 7. Адаптивність

* 3 брейкпоінти: mobile/tablet/desktop.

## 8. Помилки

* try/catch, UI повідомлення.
* Нуль `console.log`.

---

## FILE: user-flows.md

# Сценарії користувача

## Flow 1: Відкриття головної сторінки

* Завантаження `/exercises`.

## Flow 2: Фільтр

* Завантаження `/filters` → вибір → `/exercises` з фільтром.

## Flow 3: Деталі вправи

* Клік картки → `/exercises/{id}`.

## Flow 4: Rating

* Вибір 1..5 → PATCH rating.

## Flow 5: Favorites

* Add/Remove → LocalStorage.

## Flow 6: Diary

* Add/Edit/Remove entries.

---

## FILE: acceptance-criteria.md

# Критерії прийняття (TECH)

1. Семантична верстка, 3 переломи.
2. modern-normalize підключений.
3. Шрифти через font-face.
4. Зображення в `src/images`, оптимізовані, retina.
5. Оптимізоване завантаження зображень.
6. Є favicon.
7. HTML/CSS валідатори без помилок.
8. PageSpeed ≥ 90% (усі метрики).
9. Консоль без помилок і console.log.
10. Назви файлів: без пробілів/великих літер.
11. Naming: camelCase / PascalCase / UPPER_SNAKE_CASE.
12. Структура як у шаблоні + TL.
13. Видалені робочі гілки, лишаються main/gh-pages.
14. Деплой на GitHub Pages.
15. Code review від ментора.

---

## FILE: ui-spec.md

# UI Spec

* Дотримуватись Figma.
* Компоненти: header/nav, filters, cards grid, detail view, modals.
* Стани: loading/empty/error/success.
* Breakpoints: mobile/tablet/desktop.

---

## FILE: data-contracts.md

# API Контракти

* GET `/exercises`
* GET `/exercises/{id}`
* PATCH `/exercises/{id}/rating`
* GET `/filters`

Payload rating:

```json
{ "rating": 5 }
```

---

## FILE: non-functional.md

# Нефункціональні

* Lighthouse/PageSpeed ≥ 90.
* Ніяких фреймворків (React/Vue/Angular).
* Accessibility (alt/aria/keyboard focus).
* Без console.log.

---

## FILE: out-of-scope.md

# Out of scope

* React/Vue/Angular.
* Зміна структури шаблону.
* Власний бекенд.
* Авторизація.
* Платежі.
