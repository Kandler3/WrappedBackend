import { Request, Response, NextFunction } from "express";
import { AuthenticatedRequest } from "../types";

/**
 * Middleware для проверки Spotify токена авторизации
 * Просто проверяет наличие токена в заголовке Authorization
 */
export const authenticateToken = (
  req: Request & AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

    if (!token) {
      res.status(401).json({
        success: false,
        error: "Spotify access token is required",
        code: "MISSING_TOKEN",
      });
      return;
    }

    // Добавляем Spotify токен в request для использования в API
    req.spotifyToken = token;
    next();
  } catch (error) {
    console.error("Authentication error:", error);
    res.status(500).json({
      success: false,
      error: "Authentication failed",
      code: "AUTH_ERROR",
    });
  }
};

/**
 * Middleware для обновления Spotify токенов через refresh token
 */
export const refreshToken = (req: Request, res: Response): void => {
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

    // Здесь будет логика обновления через Spotify API
    // Пока возвращаем заглушку
    res.json({
      success: true,
      message: "Token refresh endpoint - to be implemented",
    });
  } catch (error) {
    console.error("Token refresh error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to refresh tokens",
      code: "REFRESH_ERROR",
    });
  }
};
