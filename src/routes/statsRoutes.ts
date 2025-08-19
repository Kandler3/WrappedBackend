import { Router } from "express";
import { statsController } from "../controllers/statsController";
import { authenticateToken } from "../middleware/auth";

/**
 * Роуты для получения статистики
 */
const router = Router();

/**
 * @swagger
 * /api/stats:
 *   get:
 *     summary: Получить информацию о доступных эндпоинтах
 *     description: Возвращает список всех доступных эндпоинтов статистики с их описанием
 *     tags: [Statistics]
 *     responses:
 *       200:
 *         description: Список доступных эндпоинтов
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
 *                         available:
 *                           type: array
 *                           description: Доступные эндпоинты
 *                           items:
 *                             type: object
 *                             properties:
 *                               endpoint:
 *                                 type: string
 *                               name:
 *                                 type: string
 *                               description:
 *                                 type: string
 *                               status:
 *                                 type: string
 *                               parameters:
 *                                 type: array
 *                                 items:
 *                                   type: string
 *                               auth:
 *                                 type: string
 *                                 description: Требования к авторизации
 *                         comingSoon:
 *                           type: array
 *                           description: Эндпоинты в разработке
 *                         totalEndpoints:
 *                           type: number
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get("/", statsController.getAvailableStats.bind(statsController));

/**
 * @swagger
 * /api/stats/top-tracks:
 *   get:
 *     summary: Получить топ-треки пользователя
 *     description: Возвращает список самых прослушиваемых треков пользователя за выбранный период. Опциональный параметр 'artist' позволяет фильтровать треки по конкретному исполнителю
 *     tags: [Statistics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/timeRange'
 *       - $ref: '#/components/parameters/limit'
 *       - $ref: '#/components/parameters/offset'
 *       - name: artist
 *         in: query
 *         required: false
 *         description: ID исполнителя в Spotify для фильтрации треков
 *         schema:
 *           type: string
 *         example: "1dfeR4HaWDbWqFHLkxsg1d"
 
 *     responses:
 *       200:
 *         description: Топ-треки пользователя
 *         content:
 *           application/json:
          *             schema:
         *               $ref: '#/components/schemas/TopTracksResponse'
 *             example:
 *               success: true
 *               data:
 *                 tracks:
 *                   - id: "4iV5W9uYEdYUVa79Axb7Rh"
 *                     name: "Bohemian Rhapsody"
 *                     artists:
 *                       - id: "1dfeR4HaWDbWqFHLkxsg1d"
 *                         name: "Queen"
 *                     album:
 *                       id: "6X9k3hgEYIFDNLXXiJ3XXX"
 *                       name: "A Night At The Opera"
 *                       imageUrl: "https://i.scdn.co/image/ab67616d0000b273..."
 *                     duration_ms: 355000
 *                     popularity: 85
 *                     external_urls:
 *                       spotify: "https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh"
 *                     preview_url: "https://p.scdn.co/mp3-preview/..."
 *                 total: 50
 *                 limit: 10
 *                 offset: 0
 *                 timeRange: "short_term"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get(
  "/top-tracks",
  authenticateToken,
  statsController.getTopTracks.bind(statsController)
);

/**
 * @swagger
 * /api/stats/top-artists:
 *   get:
 *     summary: Получить топ-исполнителей пользователя
 *     description: Возвращает список самых прослушиваемых исполнителей пользователя за выбранный период. Если указан параметр genre, фильтрует исполнителей по жанру.
 *     tags: [Statistics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/timeRange'
 *       - $ref: '#/components/parameters/limit'
 *       - $ref: '#/components/parameters/offset'
 *       - name: genre
 *         in: query
 *         description: Жанр для фильтрации исполнителей (например, "rock", "pop", "hip hop")
 *         required: false
 *         schema:
 *           type: string
 *         example: "rock"
 
 *     responses:
 *       200:
 *         description: Топ-исполнители пользователя
 *         content:
 *           application/json:
          *             schema:
         *               $ref: '#/components/schemas/TopArtistsResponse'
 *             example:
*               success: true
*               data:
*                 artists:
*                   - id: "1dfeR4HaWDbWqFHLkxsg1d"
*                     name: "Queen"
*                     genres: ["classic rock", "glam rock", "rock"]
*                     images:
*                       - url: "https://i.scdn.co/image/ab6761610000e5eb..."
*                         height: 640
*                         width: 640
*                     external_urls:
*                       spotify: "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d"
*                     followers:
*                       total: 47381234
*                     popularity: 85
*                 total: 50
*                 limit: 10
*                 offset: 0
*                 timeRange: "short_term"
*                 filter:
*                   genre: "rock"
*                   totalProcessed: 100
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get(
  "/top-artists",
  authenticateToken,
  statsController.getTopArtists.bind(statsController)
);

/**
 * @swagger
 * /api/stats/top-genres:
 *   get:
 *     summary: Получить топ-жанры пользователя
 *     description: Возвращает агрегированную статистику по музыкальным жанрам с процентами
 *     tags: [Statistics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/timeRange'
 *       - name: limit
 *         in: query
 *         required: false
 *         description: Количество топ-исполнителей для анализа жанров (1-50)
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 50
 *           default: 50
 *     responses:
 *       200:
 *         description: Топ-жанры пользователя с процентами
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TopGenresResponse'
 *             example:
 *               success: true
 *               data:
 *                 genres:
 *                   - genre: "rock"
 *                     percent: 28.5
 *                   - genre: "pop"
 *                     percent: 22.1
 *                   - genre: "indie"
 *                     percent: 15.7
 *                   - genre: "alternative"
 *                     percent: 12.3
 *                 timeRange: "short_term"
 *                 totalArtists: 50
 *                 totalGenres: 15
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get(
  "/top-genres",
  authenticateToken,
  statsController.getTopGenres.bind(statsController)
);

/**
 * @swagger
 * /api/stats/time-ranges:
 *   get:
 *     summary: Получить информацию о временных диапазонах
 *     description: Возвращает список доступных временных диапазонов для анализа статистики
 *     tags: [Statistics]
 *     responses:
 *       200:
 *         description: Список временных диапазонов
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/TimeRange'
 *             example:
 *               success: true
 *               data:
 *                 - key: "short_term"
 *                   name: "Last Month"
 *                   description: "Approximately last 4 weeks"
 *                 - key: "medium_term"
 *                   name: "Last 6 Months"
 *                   description: "Approximately last 6 months"
 *                 - key: "long_term"
 *                   name: "All Time"
 *                   description: "Calculated from ~1 year of data"
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
/**
 * @swagger
 * /api/stats/top-genres-timeline:
 *   get:
 *     summary: Получить временную шкалу топ-жанров пользователя
 *     description: Возвращает изменения в топ-3 жанрах (из medium_term) за все временные периоды
 *     tags: [Statistics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: limit
 *         in: query
 *         required: false
 *         description: Количество топ-исполнителей для анализа жанров (1-50)
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 50
 *           default: 50
 *     responses:
 *       200:
 *         description: Временная шкала топ-жанров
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
 *                         timeline:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               genre:
 *                                 type: string
 *                                 description: Название жанра
 *                               percentages:
 *                                 type: array
 *                                 items:
 *                                   type: number
 *                                 minItems: 3
 *                                 maxItems: 3
 *                                 description: Проценты для [long_term, medium_term, short_term]
 *                         periods:
 *                           type: array
 *                           items:
 *                             type: string
 *                           description: Временные периоды в порядке percentages
 *                         totalArtistsAnalyzed:
 *                           type: object
 *                           properties:
 *                             long_term:
 *                               type: number
 *                             medium_term:
 *                               type: number
 *                             short_term:
 *                               type: number
 *                         baselineGenres:
 *                           type: number
 *                           description: Количество жанров в анализе (обычно 3)
 *             example:
 *               success: true
 *               data:
 *                 timeline:
 *                   - genre: "rock"
 *                     percentages: [25.5, 28.5, 22.1]
 *                   - genre: "pop"
 *                     percentages: [18.2, 22.1, 26.3]
 *                   - genre: "indie"
 *                     percentages: [12.1, 15.7, 0]
 *                 periods: ["long_term", "medium_term", "short_term"]
 *                 totalArtistsAnalyzed:
 *                   long_term: 50
 *                   medium_term: 50
 *                   short_term: 50
 *                 baselineGenres: 3
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get(
  "/top-genres-timeline",
  authenticateToken,
  statsController.getTopGenresTimeline.bind(statsController)
);

/**
 * @swagger
 * /api/stats/mean-track-duration:
 *   get:
 *     summary: Получить среднюю продолжительность топ-треков пользователя
 *     description: Возвращает среднюю продолжительность топ 50 треков пользователя за выбранный период
 *     tags: [Statistics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/timeRange'
 *     responses:
 *       200:
 *         description: Средняя продолжительность треков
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
 *                         meanDuration:
 *                           type: object
 *                           properties:
 *                             milliseconds:
 *                               type: number
 *                               description: Средняя продолжительность в миллисекундах
 *                             seconds:
 *                               type: number
 *                               description: Средняя продолжительность в секундах
 *                             formatted:
 *                               type: string
 *                               description: Отформатированное время (мм:сс)
 *                               example: "3:45"
 *                         timeRange:
 *                           type: string
 *                           enum: ["short_term", "medium_term", "long_term"]
 *                           description: Временной период анализа
 *                         tracksAnalyzed:
 *                           type: number
 *                           description: Количество проанализированных треков
 *                         totalTracks:
 *                           type: number
 *                           description: Общее количество доступных треков
 *             example:
 *               success: true
 *               data:
 *                 meanDuration:
 *                   milliseconds: 225000
 *                   seconds: 225
 *                   formatted: "3:45"
 *                 timeRange: "short_term"
 *                 tracksAnalyzed: 50
 *                 totalTracks: 50
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get(
  "/mean-track-duration",
  authenticateToken,
  statsController.getMeanTrackDuration.bind(statsController)
);

/**
 * @swagger
 * /api/stats/mean-album-age:
 *   get:
 *     summary: Получить средний возраст альбомов из топ-треков пользователя
 *     description: Возвращает средний возраст альбомов из топ-50 треков пользователя за выбранный период
 *     tags: [Statistics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/timeRange'
 *     responses:
 *       200:
 *         description: Средний возраст альбомов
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
 *                         meanAge:
 *                           type: object
 *                           properties:
 *                             years:
 *                               type: number
 *                               description: Средний возраст в годах
 *                             months:
 *                               type: number
 *                               description: Дополнительные месяцы
 *                         timeRange:
 *                           type: string
 *                           enum: ["short_term", "medium_term", "long_term"]
 *                           description: Временной период анализа
 *                         albumsAnalyzed:
 *                           type: number
 *                           description: Количество проанализированных альбомов
 *                         totalTracks:
 *                           type: number
 *                           description: Общее количество треков из анализа
 *             example:
 *               success: true
 *               data:
 *                 meanAge:
 *                   years: 5
 *                   months: 3
 *                 timeRange: "short_term"
 *                 albumsAnalyzed: 15
 *                 totalTracks: 50
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get(
  "/mean-album-age",
  authenticateToken,
  statsController.getMeanAlbumAge.bind(statsController)
);

router.get("/time-ranges", statsController.getTimeRanges.bind(statsController));

/**
 * @swagger
 * /api/stats/artist/{id}:
 *   get:
 *     summary: Получить информацию об артисте
 *     description: Возвращает детальную информацию об артисте по его Spotify ID. Полностью дублирует функциональность Spotify API /artists/{id}
 *     tags: [Statistics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Spotify ID артиста
 *         schema:
 *           type: string
 *         example: "0TnOYISbd1XYRBk9myaseg"
 *     responses:
 *       200:
 *         description: Информация об артисте
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/ArtistObject'
 *             example:
 *               success: true
 *               data:
 *                 id: "0TnOYISbd1XYRBk9myaseg"
 *                 name: "Pitbull"
 *                 genres: ["dance pop", "miami hip hop", "pop rap"]
 *                 images:
 *                   - url: "https://i.scdn.co/image/ab6761610000e5eb..."
 *                     height: 640
 *                     width: 640
 *                 external_urls:
 *                   spotify: "https://open.spotify.com/artist/0TnOYISbd1XYRBk9myaseg"
 *                 followers:
 *                   total: 14123456
 *                 popularity: 78
 *                 type: "artist"
 *                 uri: "spotify:artist:0TnOYISbd1XYRBk9myaseg"
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       404:
 *         description: Artist not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               success: false
 *               error: "Artist not found"
 *               code: "SPOTIFY_API_ERROR"
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get(
  "/artist/:id",
  authenticateToken,
  statsController.getArtistInfo.bind(statsController)
);

export { router as statsRoutes };
