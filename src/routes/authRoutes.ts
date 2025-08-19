import { Router } from "express";
import { authController } from "../controllers/authController";

/**
 * Роуты для авторизации через Spotify OAuth
 */
const router = Router();

/**
 * @swagger
 * /auth/login:
 *   get:
 *     summary: Начать процесс авторизации
 *     description: Редиректит пользователя на страницу авторизации Spotify OAuth 2.0
 *     tags: [Authentication]
 *     responses:
 *       302:
 *         description: Редирект на Spotify авторизацию
 *         headers:
 *           Location:
 *             description: URL для авторизации на Spotify
 *             schema:
 *               type: string
 *               example: "https://accounts.spotify.com/authorize?..."
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get("/login", authController.login.bind(authController));

/**
 * @swagger
 * /auth/callback:
 *   get:
 *     summary: OAuth callback от Spotify
 *     description: Обрабатывает callback от Spotify после авторизации, обменивает code на Spotify токены и возвращает их в JSON
 *     tags: [Authentication]
 *     parameters:
 *       - name: code
 *         in: query
 *         required: true
 *         description: Authorization code от Spotify
 *         schema:
 *           type: string
 *       - name: state
 *         in: query
 *         required: false
 *         description: State для защиты от CSRF
 *         schema:
 *           type: string
 *       - name: error
 *         in: query
 *         required: false
 *         description: Ошибка от Spotify (если есть)
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Успешная авторизация - возвращает Spotify токены
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         accessToken:
 *                           type: string
 *                           description: Spotify access token
 *                         refreshToken:
 *                           type: string
 *                           description: Spotify refresh token
 *                         expiresIn:
 *                           type: number
 *                           description: Время жизни access token в секундах
 *                         message:
 *                           type: string
 *                           description: Сообщение об успешной авторизации
 *       400:
 *         description: Ошибка авторизации
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Error'
 *                 - type: object
 *                   properties:
 *                     code:
 *                       type: string
 *                       enum: ["AUTH_ERROR", "MISSING_CODE"]
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get("/callback", authController.callback.bind(authController));

/**
 * @swagger
 * /auth/refresh:
 *   post:
 *     summary: Обновить Spotify токены
 *     description: Обновляет Spotify access token используя refresh token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 description: Spotify refresh token
 *     responses:
 *       200:
 *         description: Новые Spotify токены
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       description: Сообщение об успешном обновлении
 *                     data:
 *                       type: object
 *                       properties:
 *                         accessToken:
 *                           type: string
 *                           description: Новый Spotify access token
 *                         refreshToken:
 *                           type: string
 *                           description: Spotify refresh token
 *                         expiresIn:
 *                           type: number
 *                           description: Время жизни access token в секундах
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post(
  "/refresh",
  authController.refreshSpotifyTokens.bind(authController)
);

export { router as authRoutes };
