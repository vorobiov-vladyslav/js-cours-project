# Validation

## Email Validation

### Регулярний вираз (з ТЗ)
```javascript
const emailRegex = /^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
```

### Функція валідації
```javascript
const isValidEmail = (email) => {
  const regex = /^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
  return regex.test(email);
};
```

### Приклади

#### Валідні:
- `user@domain.com` ✓
- `user.name@domain.ua` ✓
- `test@company.org` ✓
- `john@mail.co` ✓

#### Невалідні:
- `user@domain` ✗ (немає TLD)
- `@domain.com` ✗ (немає локальної частини)
- `user@.com` ✗ (немає домену)
- `user@@domain.com` ✗ (подвійний @)
- `user@domain.toolong` ✗ (TLD > 3 символів)
- `user..name@domain.com` ✗ (подвійна крапка)

---

## HTML5 Validation Attributes

### Email Input
```html
<input
  type="email"
  name="email"
  required
  pattern="^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$"
  title="Please enter a valid email address"
/>
```

---

## JavaScript Form Validation

### Basic Example
```javascript
const form = document.querySelector('.subscription-form');
const emailInput = form.querySelector('input[name="email"]');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();

  if (!email) {
    showError('Email is required');
    return;
  }

  if (!isValidEmail(email)) {
    showError('Please enter a valid email address');
    return;
  }

  // Proceed with API call
  submitForm(email);
});
```

---

## Rating Form Validation

### Rating Input
- [ ] Значення обов'язкове (1-5)
- [ ] Один з radio buttons має бути вибраний

### Email Input
- [ ] Обов'язкове поле
- [ ] Валідація за regex

```javascript
const validateRatingForm = (formData) => {
  const errors = [];

  if (!formData.rate || formData.rate < 1 || formData.rate > 5) {
    errors.push('Please select a rating');
  }

  if (!formData.email) {
    errors.push('Email is required');
  } else if (!isValidEmail(formData.email)) {
    errors.push('Please enter a valid email address');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};
```

---

## Error Display

### Inline Errors
```javascript
const showFieldError = (input, message) => {
  const errorEl = input.parentElement.querySelector('.error-message');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
  input.classList.add('invalid');
};

const clearFieldError = (input) => {
  const errorEl = input.parentElement.querySelector('.error-message');
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }
  input.classList.remove('invalid');
};
```

### Toast Notifications
```javascript
const showNotification = (message, type = 'error') => {
  // Implementation depends on chosen notification library
  // or custom implementation
};
```
