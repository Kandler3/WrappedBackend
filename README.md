# Spotify Wrapped Backend

BFF-бэкенд для Spotify Wrapped приложения с упрощенной авторизацией через Spotify токены.

## 🚀 Особенности

- **Простая авторизация** - используем Spotify токены напрямую
- **JSON ответы** - токены возвращаются в JSON формате, а не через URL
- **Автоматическое обновление** - фронтенд сам обновляет токены через `/auth/refresh`
- **Минимальная сложность** - никаких JWT, никаких велосипедов
- **Spotify API интеграция** - получение топ-треков, топ-исполнителей и статистики

## 🏗️ Архитектура

### Авторизация

1. Пользователь переходит на `/auth/login`
2. Редирект на Spotify OAuth
3. После авторизации Spotify перенаправляет на `/auth/callback?code=...`
4. Бэкенд обменивает code на токены и возвращает их в JSON
5. Фронтенд сохраняет токены и использует access token для API запросов

### API Запросы

- Все защищенные эндпоинты требуют Spotify access token
- Токен передается в заголовке: `Authorization: Bearer <spotify-token>`
- При истечении токена фронтенд обновляет его через `/auth/refresh`

## 📋 API Эндпоинты

### Авторизация

- `GET /auth/login` - начать OAuth процесс
- `GET /auth/callback` - OAuth callback от Spotify (возвращает JSON с токенами)
- `POST /auth/refresh` - обновить Spotify токены

### Статистика

- `GET /api/stats` - список доступных эндпоинтов
- `GET /api/stats/top-tracks` - топ-треки пользователя (требует Bearer токен)
- `GET /api/stats/top-artists` - топ-исполнители пользователя (требует Bearer токен)
- `GET /api/stats/top-genres` - топ-жанры пользователя с процентами (требует Bearer токен)
- `GET /api/stats/time-ranges` - временные диапазоны

### Утилиты

- `GET /` - информация об API
- `GET /health` - health check
- `GET /api-docs` - Swagger документация

## 🔧 Установка и запуск

```bash
# Установка зависимостей
npm install

# Создание .env файла
cp .env.example .env

# Настройка Spotify OAuth в .env
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
FRONTEND_URL=http://localhost:3001

# Запуск в режиме разработки
npm run dev
```

## 🌐 Настройка Spotify OAuth

1. Создайте приложение на [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Добавьте Redirect URI: `http://127.0.0.1:3000/auth/callback`
3. Скопируйте Client ID и Client Secret в `.env` файл

## 📱 Использование

### 1. Авторизация

```bash
# Откройте в браузере
http://localhost:3000/auth/login
```

### 2. Получение токенов

После успешной авторизации Spotify перенаправит на `/auth/callback?code=...`, и вы получите:

```json
{
  "success": true,
  "data": {
    "accessToken": "BQ...",
    "refreshToken": "AQ...",
    "expiresIn": 3600,
    "message": "Authentication successful"
  }
}
```

### 3. API запросы

```bash
# Получить топ-треки
curl -H "Authorization: Bearer <spotify_token>" \
     "http://localhost:3000/api/stats/top-tracks?timeRange=short_term&limit=10"

# Получить топ-исполнителей
curl -H "Authorization: Bearer <spotify_token>" \
     "http://localhost:3000/api/stats/top-artists?timeRange=short_term&limit=10"

# Получить следующие 10 треков (пагинация)
curl -H "Authorization: Bearer <spotify_token>" \
     "http://localhost:3000/api/stats/top-tracks?timeRange=short_term&limit=10&offset=10"

# Получить следующие 10 исполнителей (пагинация)
curl -H "Authorization: Bearer <spotify_token>" \
     "http://localhost:3000/api/stats/top-artists?timeRange=short_term&limit=10&offset=10"

# Получить топ-жанры пользователя
curl -H "Authorization: Bearer <spotify_token>" \
     "http://localhost:3000/api/stats/top-genres?timeRange=short_term"


```

### 4. Обновление токена

```bash
# Обновить access token
curl -X POST "http://localhost:3000/auth/refresh" \
     -H "Content-Type: application/json" \
     -d '{"refreshToken": "your_refresh_token"}'
```

## 🎯 Временные диапазоны

- **short_term** - последний месяц (~4 недели)
- **medium_term** - последние 6 месяцев
- **long_term** - весь период (~1 год)

## 🔒 Безопасность

- Spotify токены передаются только по HTTPS в продакшене
- Refresh token хранится на фронтенде
- Access token автоматически обновляется при необходимости
- Никаких JWT токенов - только Spotify токены

## 🚧 Разработка

```bash
# Запуск в режиме разработки
npm run dev

# Сборка
npm run build

# Запуск в продакшене
npm start
```

## 📚 Технологии

- **Node.js** + **TypeScript**
- **Express.js** - веб-фреймворк
- **Spotify Web API** - интеграция с Spotify
- **Swagger** - документация API

## 📁 Структура проекта

```
src/
├── config/          # Конфигурация
├── controllers/     # HTTP контроллеры
├── middleware/      # Middleware (авторизация)
├── routes/          # Маршруты API
├── services/        # Бизнес-логика
├── types/           # TypeScript типы
├── usecases/        # Use cases для статистики
├── app.ts           # Express приложение
└── server.ts        # Запуск сервера
```

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку для новой функции
3. Внесите изменения
4. Создайте Pull Request

## 📄 Лицензия

ISC License
