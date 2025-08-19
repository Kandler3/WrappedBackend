import { createApp } from "./app";
import { config } from "./config/config";

/**
 * Запуск сервера
 */
function startServer(): void {
  try {
    const app = createApp();

    const server = app.listen(config.server.port, () => {
      console.log(`
🎵 Spotify Wrapped Backend запущен!

🌐 Сервер: http://localhost:${config.server.port}
📊 Окружение: ${config.server.nodeEnv}
🎯 Frontend URL: ${config.frontend.url}

📋 Доступные эндпоинты:
• GET  /                           - Информация об API
• GET  /health                     - Health check
• GET  /auth/login                 - Авторизация через Spotify
• GET  /auth/callback              - OAuth callback (возвращает JSON с токенами)
• POST /auth/refresh               - Обновление Spotify токенов
• GET  /api/stats                  - Список доступной статистики
• GET  /api/stats/top-tracks       - Топ-треки пользователя (требует Bearer токен)
• GET  /api/stats/time-ranges      - Временные диапазоны

📝 Для начала работы:
1. Создайте .env файл с настройками Spotify OAuth
2. Откройте http://localhost:${config.server.port}/auth/login для авторизации
3. Получите токены через /auth/callback
4. Используйте Bearer токен для запросов статистики

🔧 Настройки Spotify OAuth:
• Redirect URI: ${config.spotify.redirectUri}
• Scopes: ${config.spotify.scopes}
      `);
    });

    // Graceful shutdown
    process.on("SIGTERM", () => {
      console.log("🛑 Получен сигнал SIGTERM, завершаем сервер...");
      server.close(() => {
        console.log("✅ Сервер успешно остановлен");
        process.exit(0);
      });
    });

    process.on("SIGINT", () => {
      console.log("🛑 Получен сигнал SIGINT, завершаем сервер...");
      server.close(() => {
        console.log("✅ Сервер успешно остановлен");
        process.exit(0);
      });
    });
  } catch (error) {
    console.error("❌ Ошибка запуска сервера:", error);
    process.exit(1);
  }
}

// Запускаем сервер, если файл вызван напрямую
if (require.main === module) {
  startServer();
}
