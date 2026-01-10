# Your Energy - Project Overview

## Опис проєкту

«Your Energy» — односторінковий застосунок (SPA) для пошуку та перегляду спортивних вправ за допомогою фільтрів (м'язи, частини тіла, обладнання), перегляду детальної інформації про вправу, виставлення рейтингу та ведення переліку обраних вправ.

---

## Ключові ресурси

| Ресурс | Посилання |
|--------|-----------|
| **Figma макет** | https://www.figma.com/file/1ifqGcQBIzMoc21yIqyV5q/Your-energy |
| **Swagger API** | https://your-energy.b.goit.study/api-docs/#/ |
| **API Base URL** | https://your-energy.b.goit.study/api |

---

## Сторінки

| Сторінка | Файл | Опис |
|----------|------|------|
| Home | `index.html` | Головна з фільтрами, категоріями, вправами |
| Favorites | `favorites.html` | Сторінка збережених вправ |

---

## Технології та обмеження

| Категорія | Значення |
|-----------|----------|
| **Мова** | Vanilla JavaScript (ES6+) |
| **Збірка** | Vite (не змінювати) |
| **CSS** | Vanilla CSS, modern-normalize, @font-face |
| **Заборонено** | React, Vue, Angular, зміна структури |

---

## Основні компоненти

| # | Компонент | Документація |
|---|-----------|--------------|
| 1 | Header | [01-header.md](./01-header.md) |
| 2 | Home Page | [02-home-page.md](./02-home-page.md) |
| 3 | Modal Exercise | [03-modal-exercise.md](./03-modal-exercise.md) |
| 4 | Modal Rating | [04-modal-rating.md](./04-modal-rating.md) |
| 5 | Favorites Page | [05-favorites-page.md](./05-favorites-page.md) |
| 6 | Footer | [06-footer.md](./06-footer.md) |

---

## Технічна документація

| # | Документ | Опис |
|---|----------|------|
| 7 | [07-api.md](./07-api.md) | API endpoints та структури даних |
| 8 | [08-local-storage.md](./08-local-storage.md) | localStorage management |
| 9 | [09-validation.md](./09-validation.md) | Валідація форм |
| 10 | [10-project-structure.md](./10-project-structure.md) | Структура проекту |
| 11 | [11-acceptance-criteria.md](./11-acceptance-criteria.md) | Критерії прийняття (15 пунктів) |
| 12 | [figma-structure.md](./figma-structure.md) | Детальна структура з Figma (розміри, node IDs) |

---

## Критерії прийняття (TECH)

1. Семантична верстка, 3 брейкпоінти (mobile/tablet/desktop)
2. modern-normalize підключений
3. Шрифти через @font-face
4. Зображення в `src/img`, оптимізовані, retina
5. Оптимізоване завантаження зображень
6. Є favicon
7. HTML/CSS валідатори без помилок
8. PageSpeed ≥ 90% (усі метрики)
9. Консоль без помилок і console.log
10. Назви файлів: без пробілів/великих літер
11. Naming: camelCase / PascalCase / UPPER_SNAKE_CASE
12. Структура як у шаблоні
13. Видалені робочі гілки, лишаються main/gh-pages
14. Деплой на GitHub Pages
15. Code review від ментора

---

## Запуск проєкту

```bash
npm install
npm run dev
```

## Збірка

```bash
npm run build
```

---

## Breakpoints (з Figma)

| Device | Width | Container Padding |
|--------|-------|-------------------|
| Mobile | 375px (320-767px) | 20px |
| Tablet | 768px (768-1439px) | 32px |
| Desktop | 1440px+ | 32px |

**Figma Design Widths:** Mobile: 375px, Tablet: 768px, Desktop: 1440px

---

## API Endpoints

| Method | Endpoint | Опис |
|--------|----------|------|
| GET | `/exercises` | Список вправ з пагінацією |
| GET | `/exercises/{id}` | Деталі вправи |
| PATCH | `/exercises/{id}/rating` | Оцінка вправи |
| GET | `/filters` | Список фільтрів |
| POST | `/subscription` | Email підписка |

---

## Out of Scope

- React/Vue/Angular
- Зміна структури шаблону
- Власний бекенд
- Авторизація
- Платежі
