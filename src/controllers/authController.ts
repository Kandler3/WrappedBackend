import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { spotifyService } from "../services/spotifyService";
import { tokenService } from "../services/tokenService";
import { SpotifyApiRequestError } from "../types";

/**
 * Контроллер для обработки авторизации через Spotify OAuth
 */
export class AuthController {
  /**
   * Начинает процесс авторизации
   * Редиректит пользователя на страницу авторизации Spotify
   */
  async login(_req: Request, res: Response): Promise<void> {
    try {
      // Генерируем состояние для защиты от CSRF
      const state = uuidv4();

      // Сохраняем состояние в сессии или можно использовать JWT
      // Для простоты пока не реализуем проверку state

      const authUrl = spotifyService.getAuthUrl(state);

      // Редиректим пользователя на Spotify
      res.redirect(authUrl);
    } catch (error) {
      console.error("Error in login:", error);
      res.status(500).json({
        success: false,
        error: "Failed to initiate login process",
      });
    }
  }

  /**
   * Обрабатывает callback от Spotify после авторизации
   * Обменивает authorization code на Spotify токены и возвращает их в JSON
   */
  async callback(req: Request, res: Response): Promise<void> {
    try {
      const { code, error } = req.query;

      // Проверяем, не было ли ошибки от Spotify
      if (error) {
        console.error("Spotify authorization error:", error);
        res.status(400).json({
          success: false,
          error: "Authorization was denied or failed",
          code: "AUTH_ERROR",
        });
        return;
      }

      // Проверяем наличие authorization code
      if (!code || typeof code !== "string") {
        console.error("Missing authorization code");
        res.status(400).json({
          success: false,
          error: "Missing authorization code",
          code: "MISSING_CODE",
        });
        return;
      }

      // Обмениваем код на токены
      const tokenResponse = await spotifyService.exchangeCodeForTokens(code);

      // Сохраняем токены и получаем их для фронтенда
      const spotifyTokens = tokenService.saveTokens(
        tokenResponse.access_token,
        tokenResponse.refresh_token!,
        tokenResponse.expires_in
      );

      console.log(`User successfully authenticated with Spotify tokens`);

      // Возвращаем токены в JSON формате
      res.json({
        success: true,
        data: {
          ...spotifyTokens,
          message: "Authentication successful",
        },
      });
    } catch (error) {
      console.error("Error in callback:", error);

      if (error instanceof SpotifyApiRequestError) {
        res.status(500).json({
          success: false,
          error: "Failed to authenticate with Spotify",
          code: "SPOTIFY_ERROR",
        });
      } else {
        res.status(500).json({
          success: false,
          error: "An unexpected error occurred",
          code: "INTERNAL_ERROR",
        });
      }
    }
  }

  /**
   * Обновляет Spotify токены через refresh token
   */
  async refreshSpotifyTokens(req: Request, res: Response): Promise<void> {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        res.status(400).json({
          success: false,
          error: "Refresh token is required",
          code: "MISSING_REFRESH_TOKEN",
        });
        return;
      }

      // Обновляем Spotify токены
      const newTokenResponse = await spotifyService.refreshAccessToken(
        refreshToken
      );

      res.json({
        success: true,
        message: "Tokens refreshed successfully",
        data: {
          accessToken: newTokenResponse.access_token,
          refreshToken: refreshToken, // refresh token остается тем же
          expiresIn: newTokenResponse.expires_in,
        },
      });
    } catch (error) {
      console.error("Error refreshing Spotify tokens:", error);

      if (error instanceof SpotifyApiRequestError) {
        res.status(error.statusCode).json({
          success: false,
          error: "Failed to refresh Spotify tokens",
          code: "SPOTIFY_REFRESH_ERROR",
        });
      } else {
        res.status(500).json({
          success: false,
          error: "Failed to refresh tokens",
        });
      }
    }
  }
}

// Экспортируем экземпляр контроллера
export const authController = new AuthController();
