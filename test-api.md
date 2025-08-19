# Тестирование API

## 🧪 Проверка эндпоинтов

### 1. Базовые эндпоинты

```bash
# Информация об API
curl http://localhost:3000/

# Health check
curl http://localhost:3000/health

# Swagger документация
curl http://localhost:3000/api-docs
```

### 2. Авторизация

```bash
# Начало авторизации (должен редиректить на Spotify)
curl -L http://localhost:3000/auth/login

# Callback (должен вернуть ошибку без code)
curl http://localhost:3000/auth/callback

# Обновление токена (должен вернуть ошибку без refresh token)
curl -X POST http://localhost:3000/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 3. Статистика

```bash
# Список доступной статистики
curl http://localhost:3000/api/stats

# Временные диапазоны
curl http://localhost:3000/api/stats/time-ranges

# Топ-треки (должен вернуть ошибку без токена)
curl http://localhost:3000/api/stats/top-tracks

# Топ-треки с невалидным токеном
curl -H "Authorization: Bearer invalid_token" \
  http://localhost:3000/api/stats/top-tracks

# Топ-треки по исполнителю (должен вернуть ошибку без токена)
curl "http://localhost:3000/api/stats/top-tracks?artist=1dfeR4HaWDbWqFHLkxsg1d"

# Топ-треки с параметрами
curl "http://localhost:3000/api/stats/top-tracks?timeRange=medium_term&limit=20&artist=1dfeR4HaWDbWqFHLkxsg1d"

# Информация об артисте (должен вернуть ошибку без токена)
curl http://localhost:3000/api/stats/artist/0TnOYISbd1XYRBk9myaseg

# Информация об артисте с невалидным токеном
curl -H "Authorization: Bearer invalid_token" \
  http://localhost:3000/api/stats/artist/0TnOYISbd1XYRBk9myaseg
```

## ✅ Ожидаемые результаты

### Успешные ответы:

- `/` - информация об API
- `/health` - статус сервера
- `/api/stats` - список эндпоинтов
- `/api/stats/time-ranges` - временные диапазоны

### Новый функционал - фильтрация по жанру:

```bash
# Топ-исполнители без фильтрации
curl -X GET "http://localhost:3000/api/stats/top-artists?limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Топ-исполнители жанра "rock"
curl -X GET "http://localhost:3000/api/stats/top-artists?genre=rock&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Топ-исполнители жанра "pop" с пагинацией
curl -X GET "http://localhost:3000/api/stats/top-artists?genre=pop&limit=20&offset=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Ошибки авторизации:

- `/api/stats/top-tracks` без токена → 401 "Spotify access token is required"
- `/api/stats/top-tracks` с невалидным токеном → 401 "Spotify access token is required"
- `/api/stats/top-artists` без токена → 401 "Spotify access token is required"
- `/api/stats/artist/{id}` без токена → 401 "Spotify access token is required"
- `/api/stats/artist/{id}` с невалидным токеном → 401 "Spotify access token is required"

### Ошибки валидации:

- `/auth/refresh` без refresh token → 400 "Refresh token is required"
- `/auth/callback` без code → 400 "Missing authorization code"

## 🔍 Проверка Swagger

1. Откройте http://localhost:3000/api-docs
2. Убедитесь, что все эндпоинты отображаются
3. Проверьте схемы данных
4. Протестируйте эндпоинты через Swagger UI
