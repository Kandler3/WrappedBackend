import { Request, Response } from "express";
import { getTopTracksUseCase } from "../usecases/getTopTracks";
import { getTopTracksByArtistUseCase } from "../usecases/getTopTracksByArtist";
import { getTopArtistsUseCase } from "../usecases/getTopArtists";
import { getTopArtistsByGenreUseCase } from "../usecases/getTopArtistsByGenre";
import { getTopGenresUseCase } from "../usecases/getTopGenres";
import { getTopGenresTimelineUseCase } from "../usecases/getTopGenresTimeline";
import { getMeanTrackDurationUseCase } from "../usecases/getMeanTrackDuration";
import { getMeanAlbumAgeUseCase } from "../usecases/getMeanAlbumAge";
import { getArtistInfoUseCase } from "../usecases/getArtistInfo";
import {
  TokenExpiredError,
  SpotifyApiRequestError,
  AuthenticatedRequest,
} from "../types";

/**
 * Контроллер для обработки запросов статистики
 */
export class StatsController {
  /**
   * Получает топ-треки пользователя
   * GET /api/stats/top-tracks?timeRange=...&limit=...&offset=...&artist=...
   * Если указан параметр artist, фильтрует треки по исполнителю
   * Требует Spotify access token в заголовке Authorization
   */
  async getTopTracks(
    req: Request & AuthenticatedRequest,
    res: Response
  ): Promise<void> {
    try {
      const {
        timeRange = "short_term",
        limit = "10",
        offset = "0",
        artist,
      } = req.query;

      const spotifyToken = req.spotifyToken;

      if (!spotifyToken) {
        res.status(401).json({
          success: false,
          error: "Spotify access token is required",
          code: "MISSING_TOKEN",
        });
        return;
      }

      // Валидация timeRange
      const validTimeRanges = ["short_term", "medium_term", "long_term"];
      if (
        typeof timeRange !== "string" ||
        !validTimeRanges.includes(timeRange)
      ) {
        res.status(400).json({
          success: false,
          error:
            "Invalid time range. Must be one of: short_term, medium_term, long_term",
        });
        return;
      }

      // Валидация limit
      const parsedLimit = parseInt(limit as string, 10);
      if (isNaN(parsedLimit) || parsedLimit < 1 || parsedLimit > 50) {
        res.status(400).json({
          success: false,
          error: "Limit must be a number between 1 and 50",
        });
        return;
      }

      // Валидация offset
      const parsedOffset = parseInt(offset as string, 10);
      if (isNaN(parsedOffset) || parsedOffset < 0) {
        res.status(400).json({
          success: false,
          error: "Offset must be a non-negative number",
        });
        return;
      }

      // Выбираем подходящий use-case в зависимости от наличия параметра artist
      let result;
      if (artist && typeof artist === "string") {
        // Если указан исполнитель, фильтруем треки по нему
        result = await getTopTracksByArtistUseCase.execute(
          spotifyToken,
          artist,
          timeRange as "short_term" | "medium_term" | "long_term",
          parsedLimit,
          parsedOffset
        );
      } else {
        // Обычное получение топ-треков
        result = await getTopTracksUseCase.execute(
          spotifyToken,
          timeRange as "short_term" | "medium_term" | "long_term",
          parsedLimit,
          parsedOffset
        );
      }

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error("Error getting top tracks:", error);

      if (error instanceof TokenExpiredError) {
        res.status(401).json({
          success: false,
          error: "Spotify token has expired. Please refresh your token.",
          code: "TOKEN_EXPIRED",
        });
      } else if (error instanceof SpotifyApiRequestError) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
          code: "SPOTIFY_API_ERROR",
        });
      } else {
        res.status(500).json({
          success: false,
          error: "Failed to get top tracks",
        });
      }
    }
  }

  /**
   * Получает информацию о временных диапазонах
   * GET /api/stats/time-ranges
   */
  async getTimeRanges(_req: Request, res: Response): Promise<void> {
    try {
      const timeRanges = [
        {
          key: "short_term",
          name: "Last Month",
          description: "Approximately last 4 weeks",
        },
        {
          key: "medium_term",
          name: "Last 6 Months",
          description: "Approximately last 6 months",
        },
        {
          key: "long_term",
          name: "All Time",
          description: "Calculated from ~1 year of data",
        },
      ];

      res.json({
        success: true,
        data: timeRanges,
      });
    } catch (error) {
      console.error("Error getting time ranges:", error);
      res.status(500).json({
        success: false,
        error: "Failed to get time ranges",
      });
    }
  }

  /**
   * Получает топ-исполнителей пользователя
   * GET /api/stats/top-artists?timeRange=...&limit=...&offset=...&genre=...
   * Если указан параметр genre, фильтрует исполнителей по жанру
   * Требует Spotify access token в заголовке Authorization
   */
  async getTopArtists(
    req: Request & AuthenticatedRequest,
    res: Response
  ): Promise<void> {
    try {
      const {
        timeRange = "short_term",
        limit = "10",
        offset = "0",
        genre,
      } = req.query;

      const spotifyToken = req.spotifyToken;

      if (!spotifyToken) {
        res.status(401).json({
          success: false,
          error: "Spotify access token is required",
          code: "MISSING_TOKEN",
        });
        return;
      }

      // Валидация timeRange
      const validTimeRanges = ["short_term", "medium_term", "long_term"];
      if (
        typeof timeRange !== "string" ||
        !validTimeRanges.includes(timeRange)
      ) {
        res.status(400).json({
          success: false,
          error:
            "Invalid time range. Must be one of: short_term, medium_term, long_term",
        });
        return;
      }

      // Валидация limit
      const parsedLimit = parseInt(limit as string, 10);
      if (isNaN(parsedLimit) || parsedLimit < 1 || parsedLimit > 50) {
        res.status(400).json({
          success: false,
          error: "Limit must be a number between 1 and 50",
        });
        return;
      }

      // Валидация offset
      const parsedOffset = parseInt(offset as string, 10);
      if (isNaN(parsedOffset) || parsedOffset < 0) {
        res.status(400).json({
          success: false,
          error: "Offset must be a non-negative number",
        });
        return;
      }

      // Выбираем подходящий use-case в зависимости от наличия параметра genre
      let result;
      if (genre && typeof genre === "string") {
        // Если указан жанр, фильтруем исполнителей по нему
        result = await getTopArtistsByGenreUseCase.execute(
          spotifyToken,
          genre,
          timeRange as "short_term" | "medium_term" | "long_term",
          parsedLimit,
          parsedOffset
        );
      } else {
        // Обычное получение топ-исполнителей
        result = await getTopArtistsUseCase.execute(
          spotifyToken,
          timeRange as "short_term" | "medium_term" | "long_term",
          parsedLimit,
          parsedOffset
        );
      }

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error("Error getting top artists:", error);

      if (error instanceof TokenExpiredError) {
        res.status(401).json({
          success: false,
          error: "Spotify token has expired. Please refresh your token.",
          code: "TOKEN_EXPIRED",
        });
      } else if (error instanceof SpotifyApiRequestError) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
          code: "SPOTIFY_API_ERROR",
        });
      } else {
        res.status(500).json({
          success: false,
          error: "Failed to get top artists",
        });
      }
    }
  }

  /**
   * Получает статистику топ-жанров пользователя
   * GET /api/stats/top-genres?timeRange=...&limit=...
   * Требует Spotify access token в заголовке Authorization
   */
  async getTopGenres(
    req: Request & AuthenticatedRequest,
    res: Response
  ): Promise<void> {
    try {
      const { timeRange = "short_term", limit = "50" } = req.query;

      const spotifyToken = req.spotifyToken;

      if (!spotifyToken) {
        res.status(401).json({
          success: false,
          error: "Spotify access token is required",
          code: "MISSING_TOKEN",
        });
        return;
      }

      // Валидация timeRange
      const validTimeRanges = ["short_term", "medium_term", "long_term"];
      if (
        typeof timeRange !== "string" ||
        !validTimeRanges.includes(timeRange)
      ) {
        res.status(400).json({
          success: false,
          error:
            "Invalid time range. Must be one of: short_term, medium_term, long_term",
        });
        return;
      }

      // Валидация limit (для анализа жанров имеет смысл брать больше исполнителей)
      const parsedLimit = parseInt(limit as string, 10);
      if (isNaN(parsedLimit) || parsedLimit < 1 || parsedLimit > 50) {
        res.status(400).json({
          success: false,
          error: "Limit must be a number between 1 and 50",
        });
        return;
      }

      // Получаем топ-жанры через use-case, передавая Spotify токен
      const result = await getTopGenresUseCase.execute(
        spotifyToken,
        timeRange as "short_term" | "medium_term" | "long_term",
        parsedLimit
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error("Error getting top genres:", error);

      if (error instanceof TokenExpiredError) {
        res.status(401).json({
          success: false,
          error: "Spotify token has expired. Please refresh your token.",
          code: "TOKEN_EXPIRED",
        });
      } else if (error instanceof SpotifyApiRequestError) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
          code: "SPOTIFY_API_ERROR",
        });
      } else {
        res.status(500).json({
          success: false,
          error: "Failed to get top genres",
        });
      }
    }
  }

  /**
   * Получает временную шкалу топ-жанров пользователя
   * GET /api/stats/top-genres-timeline?limit=...
   * Требует Spotify access token в заголовке Authorization
   */
  async getTopGenresTimeline(
    req: Request & AuthenticatedRequest,
    res: Response
  ): Promise<void> {
    try {
      const { limit = "50" } = req.query;

      const spotifyToken = req.spotifyToken;

      if (!spotifyToken) {
        res.status(401).json({
          success: false,
          error: "Spotify access token is required",
          code: "MISSING_TOKEN",
        });
        return;
      }

      // Валидация limit (для анализа жанров имеет смысл брать больше исполнителей)
      const parsedLimit = parseInt(limit as string, 10);
      if (isNaN(parsedLimit) || parsedLimit < 1 || parsedLimit > 50) {
        res.status(400).json({
          success: false,
          error: "Limit must be a number between 1 and 50",
        });
        return;
      }

      // Получаем временную шкалу топ-жанров через use-case
      const result = await getTopGenresTimelineUseCase.execute(
        spotifyToken,
        parsedLimit
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error("Error getting top genres timeline:", error);

      if (error instanceof TokenExpiredError) {
        res.status(401).json({
          success: false,
          error: "Spotify token has expired. Please refresh your token.",
          code: "TOKEN_EXPIRED",
        });
      } else if (error instanceof SpotifyApiRequestError) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
          code: "SPOTIFY_API_ERROR",
        });
      } else {
        res.status(500).json({
          success: false,
          error: "Failed to get top genres timeline",
        });
      }
    }
  }

  /**
   * Получает среднюю продолжительность топ-треков пользователя
   * GET /api/stats/mean-track-duration?timeRange=...
   * Требует Spotify access token в заголовке Authorization
   */
  async getMeanTrackDuration(
    req: Request & AuthenticatedRequest,
    res: Response
  ): Promise<void> {
    try {
      const { timeRange = "short_term" } = req.query;

      const spotifyToken = req.spotifyToken;

      if (!spotifyToken) {
        res.status(401).json({
          success: false,
          error: "Spotify access token is required",
          code: "MISSING_TOKEN",
        });
        return;
      }

      // Валидация timeRange
      const validTimeRanges = ["short_term", "medium_term", "long_term"];
      if (
        typeof timeRange !== "string" ||
        !validTimeRanges.includes(timeRange)
      ) {
        res.status(400).json({
          success: false,
          error:
            "Invalid time range. Must be one of: short_term, medium_term, long_term",
        });
        return;
      }

      // Получаем среднюю продолжительность треков через use-case
      const result = await getMeanTrackDurationUseCase.execute(
        spotifyToken,
        timeRange as "short_term" | "medium_term" | "long_term"
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error("Error getting mean track duration:", error);

      if (error instanceof TokenExpiredError) {
        res.status(401).json({
          success: false,
          error: "Spotify token has expired. Please refresh your token.",
          code: "TOKEN_EXPIRED",
        });
      } else if (error instanceof SpotifyApiRequestError) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
          code: "SPOTIFY_API_ERROR",
        });
      } else {
        res.status(500).json({
          success: false,
          error: "Failed to get mean track duration",
        });
      }
    }
  }

  /**
   * Получает средний возраст альбомов из топ-треков пользователя
   * GET /api/stats/mean-album-age?timeRange=...
   * Требует Spotify access token в заголовке Authorization
   */
  async getMeanAlbumAge(
    req: Request & AuthenticatedRequest,
    res: Response
  ): Promise<void> {
    try {
      const { timeRange = "short_term" } = req.query;

      const spotifyToken = req.spotifyToken;

      if (!spotifyToken) {
        res.status(401).json({
          success: false,
          error: "Spotify access token is required",
          code: "MISSING_TOKEN",
        });
        return;
      }

      // Валидация timeRange
      const validTimeRanges = ["short_term", "medium_term", "long_term"];
      if (
        typeof timeRange !== "string" ||
        !validTimeRanges.includes(timeRange)
      ) {
        res.status(400).json({
          success: false,
          error:
            "Invalid timeRange. Must be one of: short_term, medium_term, long_term",
          code: "INVALID_TIME_RANGE",
        });
        return;
      }

      const result = await getMeanAlbumAgeUseCase.execute(
        spotifyToken,
        timeRange as "short_term" | "medium_term" | "long_term"
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      console.error("Error getting mean album age:", error);

      if (error instanceof TokenExpiredError) {
        res.status(401).json({
          success: false,
          error: "Spotify access token expired",
          code: "TOKEN_EXPIRED",
        });
        return;
      }

      if (error instanceof SpotifyApiRequestError) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
          code: "SPOTIFY_API_ERROR",
          details: error.spotifyError,
        });
        return;
      }

      res.status(500).json({
        success: false,
        error: "Failed to get mean album age",
        code: "INTERNAL_ERROR",
      });
    }
  }

  /**
   * Получает информацию об артисте по его ID
   * GET /api/stats/artist/:id
   * Требует Spotify access token в заголовке Authorization
   */
  async getArtistInfo(
    req: Request & AuthenticatedRequest,
    res: Response
  ): Promise<void> {
    try {
      const { id: artistId } = req.params;

      const spotifyToken = req.spotifyToken;

      if (!spotifyToken) {
        res.status(401).json({
          success: false,
          error: "Spotify access token is required",
          code: "MISSING_TOKEN",
        });
        return;
      }

      if (!artistId) {
        res.status(400).json({
          success: false,
          error: "Artist ID is required",
          code: "MISSING_ARTIST_ID",
        });
        return;
      }

      // Получаем информацию об артисте через use-case
      const result = await getArtistInfoUseCase.execute(spotifyToken, artistId);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error("Error getting artist info:", error);

      if (error instanceof TokenExpiredError) {
        res.status(401).json({
          success: false,
          error: "Spotify token has expired. Please refresh your token.",
          code: "TOKEN_EXPIRED",
        });
      } else if (error instanceof SpotifyApiRequestError) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
          code: "SPOTIFY_API_ERROR",
        });
      } else {
        res.status(500).json({
          success: false,
          error: "Failed to get artist information",
        });
      }
    }
  }

  /**
   * Получает общую информацию о доступных эндпоинтах статистики
   * GET /api/stats
   */
  async getAvailableStats(_req: Request, res: Response): Promise<void> {
    try {
      const availableStats = [
        {
          endpoint: "/api/stats/top-tracks",
          name: "Top Tracks",
          description:
            "Get user's top tracks for different time ranges. Optional 'artist' parameter to filter by specific artist",
          status: "available",
          parameters: ["timeRange", "limit", "offset", "artist"],
          auth: "Spotify access token required",
        },
        {
          endpoint: "/api/stats/top-artists",
          name: "Top Artists",
          description: "Get user's top artists for different time ranges",
          status: "available",
          parameters: ["timeRange", "limit", "offset"],
          auth: "Spotify access token required",
        },
        {
          endpoint: "/api/stats/top-genres",
          name: "Top Genres",
          description: "Get user's top music genres with percentages",
          status: "available",
          parameters: ["timeRange", "limit"],
          auth: "Spotify access token required",
        },
        {
          endpoint: "/api/stats/top-genres-timeline",
          name: "Top Genres Timeline",
          description:
            "Get timeline of top 3 genres across different time ranges",
          status: "available",
          parameters: ["limit"],
          auth: "Spotify access token required",
        },
        {
          endpoint: "/api/stats/mean-track-duration",
          name: "Mean Track Duration",
          description: "Get average duration of user's top tracks",
          status: "available",
          parameters: ["timeRange"],
          auth: "Spotify access token required",
        },
        {
          endpoint: "/api/stats/mean-album-age",
          name: "Mean Album Age",
          description: "Get average age of albums from user's top tracks",
          status: "available",
          parameters: ["timeRange"],
          auth: "Spotify access token required",
        },
        {
          endpoint: "/api/stats/artist/:id",
          name: "Artist Information",
          description: "Get detailed information about a specific artist",
          status: "available",
          parameters: ["id"],
          auth: "Spotify access token required",
        },
      ];

      res.json({
        success: true,
        data: {
          available: availableStats.filter(
            (stat) => stat.status === "available"
          ),
          comingSoon: availableStats.filter(
            (stat) => stat.status === "coming_soon"
          ),
          totalEndpoints: availableStats.length,
        },
      });
    } catch (error) {
      console.error("Error getting available stats:", error);
      res.status(500).json({
        success: false,
        error: "Failed to get available statistics",
      });
    }
  }
}

// Экспортируем экземпляр контроллера
export const statsController = new StatsController();
