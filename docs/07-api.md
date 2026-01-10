# API Documentation

## Base URL
```
https://your-energy.b.goit.study/api
```

---

## Endpoints

### 1. GET /filters
Отримання категорій за типом фільтра.

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| filter | string | Yes | `Muscles`, `Body parts`, `Equipment` |
| page | number | No | Номер сторінки (default: 1) |
| limit | number | No | Кількість на сторінці |

**Example:**
```
GET /filters?filter=Muscles&limit=12&page=1
```

**Response:**
```json
{
  "page": 1,
  "perPage": "12",
  "totalPages": 7,
  "results": [
    {
      "filter": "Muscles",
      "name": "abs",
      "imgURL": "https://ftp.goit.study/img/power-pulse/filters/abs_bdi0dw.jpg"
    }
  ]
}
```

**Filter Object:**
| Field | Type | Description |
|-------|------|-------------|
| filter | string | Тип фільтра |
| name | string | Назва категорії |
| imgURL | string | URL зображення (УВАГА: imgURL, не imgUrl!) |

---

### 2. GET /exercises
Отримання списку вправ.

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| bodypart | string | No | Фільтр по частині тіла |
| muscles | string | No | Фільтр по м'язам |
| equipment | string | No | Фільтр по обладнанню |
| keyword | string | No | Пошук за ключовим словом |
| page | number | No | Номер сторінки (default: 1) |
| limit | number | No | Кількість на сторінці |

**Example:**
```
GET /exercises?muscles=abs&limit=10&page=1
GET /exercises?bodypart=waist&keyword=sit&limit=10&page=1
```

**Response:**
```json
{
  "page": 1,
  "perPage": 10,
  "totalPages": 657,
  "results": [
    {
      "_id": "64f389465ae26083f39b17a2",
      "bodyPart": "waist",
      "equipment": "body weight",
      "gifUrl": "https://ftp.goit.study/img/power-pulse/gifs/0001.gif",
      "name": "3/4 sit-up",
      "target": "abs",
      "description": "This refers to your core muscles, which include the rectus abdominis, obliques, and transverse abdominis...",
      "rating": 3.74,
      "burnedCalories": 220,
      "time": 3,
      "popularity": 30978
    }
  ]
}
```

**Exercise Object:**
| Field | Type | Description |
|-------|------|-------------|
| _id | string | Унікальний ID вправи |
| bodyPart | string | Частина тіла |
| equipment | string | Необхідне обладнання |
| gifUrl | string | URL GIF-анімації |
| name | string | Назва вправи |
| target | string | Цільовий м'яз |
| description | string | Опис вправи |
| rating | number | Рейтинг (0-5) |
| burnedCalories | number | Калорії за `time` хвилин |
| time | number | Час виконання (хвилини, завжди 3) |
| popularity | number | Кількість переглядів |

---

### 3. GET /exercises/:id
Отримання однієї вправи за ID.

**Example:**
```
GET /exercises/64f389465ae26083f39b17a2
```

**Response:** Single Exercise Object (same structure as above)

---

### 4. PATCH /exercises/:id/rating
Додавання оцінки до вправи.

**Request Body:**
```json
{
  "rate": 5,
  "email": "user@example.com",
  "review": "Great exercise!"
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| rate | number | Yes | Оцінка (1-5) |
| email | string | Yes | Email користувача |
| review | string | No | Текст відгуку |

**Response:** Updated Exercise Object

---

### 5. GET /quote
Отримання цитати дня.

**Response:**
```json
{
  "author": "Serena Williams",
  "quote": "I really think a champion is defined not by their wins but by how they can recover when they fall."
}
```

**Quote Object:**
| Field | Type | Description |
|-------|------|-------------|
| author | string | Автор цитати |
| quote | string | Текст цитати |

---

### 6. POST /subscription
Підписка на email-розсилку.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Success Response:**
```json
{
  "message": "Subscription successful"
}
```

**Error Response (already subscribed):**
```json
{
  "message": "Subscription already exists"
}
```

---

## Pagination Response Structure

Усі списки повертаються з пагінацією:

```json
{
  "page": 1,           // Поточна сторінка
  "perPage": 10,       // Кількість на сторінці
  "totalPages": 65,    // Загальна кількість сторінок
  "results": [...]     // Масив даних
}
```

---

## Error Handling

**HTTP Status Codes:**
| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad Request (invalid parameters) |
| 404 | Not Found |
| 409 | Conflict (e.g., duplicate subscription) |
| 500 | Server Error |

**Error Response Format:**
```json
{
  "message": "Error description"
}
```

---

## Важливі примітки

1. **imgURL vs imgUrl**: У filters відповіді поле називається `imgURL` (з великими літерами)
2. **gifUrl**: У exercises відповіді поле називається `gifUrl` (з маленькою літерою)
3. **Filter values**: Використовуй точні значення: `Muscles`, `Body parts`, `Equipment`
4. **time**: Завжди 3 хвилини для всіх вправ
5. **burnedCalories**: Калорії за 3 хвилини виконання
