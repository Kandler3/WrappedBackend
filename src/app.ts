import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { config } from "./config/config";
import { specs } from "./config/swagger";
import { authRoutes } from "./routes/authRoutes";
import { statsRoutes } from "./routes/statsRoutes";

/**
 * Создание и настройка Express приложения
 */
export function createApp(): express.Application {
  const app = express();

  app.use(cors());

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Логирование запросов в development режиме
  if (config.server.nodeEnv === "development") {
    app.use((req, _res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
      next();
    });
  }

  /**
   * @swagger
   * /health:
   *   get:
   *     summary: Health check
   *     description: Проверка состояния сервера
   *     tags: [Utils]
   *     responses:
   *       200:
   *         description: Сервер работает нормально
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: "healthy"
   *                 timestamp:
   *                   type: string
   *                   format: date-time
   *                   example: "2023-01-01T12:00:00.000Z"
   *                 environment:
   *                   type: string
   *                   example: "development"
   */
  app.get("/health", (_req, res) => {
    res.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      environment: config.server.nodeEnv,
    });
  });

  /**
   * @swagger
   * /:
   *   get:
   *     summary: Информация об API
   *     description: Возвращает общую информацию о сервисе и доступных эндпоинтах
   *     tags: [Utils]
   *     responses:
   *       200:
   *         description: Информация об API
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 name:
   *                   type: string
   *                   example: "Spotify Wrapped Backend"
   *                 version:
   *                   type: string
   *                   example: "1.0.0"
   *                 description:
   *                   type: string
   *                   example: "BFF backend for Spotify Wrapped application"
   *                 endpoints:
   *                   type: object
   *                   description: Список доступных групп эндпоинтов
   *                 documentation:
   *                   type: object
   *                   description: Ссылки на документацию
   */
  app.get("/", (_req, res) => {
    res.json({
      name: "Spotify Wrapped Backend",
      version: "1.0.0",
      description: "BFF backend for Spotify Wrapped application",
      endpoints: {
        auth: {
          login: "GET /auth/login",
          callback: "GET /auth/callback",
          status: "GET /auth/status/:userId",
          logout: "POST /auth/logout/:userId",
        },
        stats: {
          overview: "GET /api/stats",
          topTracks: "GET /api/stats/top-tracks",
          topArtists: "GET /api/stats/top-artists (coming soon)",
          genres: "GET /api/stats/genres (coming soon)",
          timeRanges: "GET /api/stats/time-ranges",
        },
        health: "GET /health",
      },
      documentation: {
        api: "/api-docs",
        apiJson: "/api-docs.json",
        spotify: "https://developer.spotify.com/documentation/web-api/",
        oauth:
          "https://developer.spotify.com/documentation/general/guides/authorization-guide/",
      },
    });
  });

  // OpenAPI JSON спецификация
  /**
   * @swagger
   * /api-docs.json:
   *   get:
   *     summary: OpenAPI спецификация в JSON формате
   *     description: Возвращает полную OpenAPI 3.0 спецификацию API в JSON формате для программного использования
   *     tags: [Utils]
   *     responses:
   *       200:
   *         description: OpenAPI спецификация
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               description: OpenAPI 3.0 спецификация
   *             example:
   *               openapi: "3.0.0"
   *               info:
   *                 title: "Spotify Wrapped Backend API"
   *                 version: "1.0.0"
   */
  app.get("/api-docs.json", (_req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(specs);
  });

  // Swagger документация
  app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(specs, {
      explorer: true,
      customCss: ".swagger-ui .topbar { display: none }",
      customSiteTitle: "Spotify Wrapped API Documentation",
      swaggerOptions: {
        persistAuthorization: true,
        displayRequestDuration: true,
        defaultModelsExpandDepth: 2,
        defaultModelExpandDepth: 2,
        docExpansion: "none",
        filter: true,
        showExtensions: true,
        showCommonExtensions: true,
        url: "/api-docs.json", // Указываем путь к JSON спецификации
      },
    })
  );

  // Подключение роутов
  app.use("/auth", authRoutes);
  app.use("/api/stats", statsRoutes);

  // 404 обработчик
  app.use("*", (req, res) => {
    res.status(404).json({
      success: false,
      error: "Endpoint not found",
      path: req.originalUrl,
      method: req.method,
    });
  });

  // Глобальный обработчик ошибок
  app.use(
    (
      err: any,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      console.error("Unhandled error:", err);

      res.status(err.status || 500).json({
        success: false,
        error:
          config.server.nodeEnv === "development"
            ? err.message
            : "Internal server error",
        ...(config.server.nodeEnv === "development" && { stack: err.stack }),
      });
    }
  );

  return app;
}
