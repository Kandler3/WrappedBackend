import { v4 as uuidv4 } from "uuid";
import { UserToken, SpotifyTokens } from "../types";

/**
 * Сервис для управления токенами пользователей
 * В данной реализации использует in-memory хранилище
 * В продакшене следует заменить на Redis или БД
 */
class TokenService {
  private tokens: Map<string, UserToken> = new Map();

  /**
   * Сохраняет токены пользователя и возвращает их для фронтенда
   * @param accessToken - Access token от Spotify
   * @param refreshToken - Refresh token от Spotify
   * @param expiresIn - Время жизни access token в секундах
   * @returns Spotify токены для фронтенда
   */
  saveTokens(
    accessToken: string,
    refreshToken: string,
    expiresIn: number
  ): SpotifyTokens {
    const userId = uuidv4();
    const expiresAt = new Date(Date.now() + expiresIn * 1000);

    const userToken: UserToken = {
      userId,
      accessToken,
      refreshToken,
      expiresAt,
    };

    this.tokens.set(userId, userToken);

    return {
      accessToken,
      refreshToken,
      expiresIn,
    };
  }

  /**
   * Обновляет access token для пользователя
   * @param userId - ID пользователя
   * @param accessToken - Новый access token
   * @param expiresIn - Время жизни нового access token в секундах
   */
  updateAccessToken(
    userId: string,
    accessToken: string,
    expiresIn: number
  ): void {
    const userToken = this.tokens.get(userId);
    if (!userToken) {
      throw new Error("User token not found");
    }

    userToken.accessToken = accessToken;
    userToken.expiresAt = new Date(Date.now() + expiresIn * 1000);
    this.tokens.set(userId, userToken);
  }

  /**
   * Получает токены пользователя
   * @param userId - ID пользователя
   * @returns Токены пользователя или null, если не найдены
   */
  getUserTokens(userId: string): UserToken | null {
    return this.tokens.get(userId) || null;
  }

  /**
   * Проверяет, не истёк ли access token
   * @param userId - ID пользователя
   * @returns true, если токен истёк
   */
  isTokenExpired(userId: string): boolean {
    const userToken = this.tokens.get(userId);
    if (!userToken) {
      return true;
    }

    return new Date() >= userToken.expiresAt;
  }

  /**
   * Получает действующий access token
   * Если токен истёк, возвращает null
   * @param userId - ID пользователя
   * @returns Access token или null
   */
  getValidAccessToken(userId: string): string | null {
    const userToken = this.tokens.get(userId);
    if (!userToken) {
      return null;
    }

    if (this.isTokenExpired(userId)) {
      return null;
    }

    return userToken.accessToken;
  }

  /**
   * Получает refresh token пользователя
   * @param userId - ID пользователя
   * @returns Refresh token или null
   */
  getRefreshToken(userId: string): string | null {
    const userToken = this.tokens.get(userId);
    return userToken ? userToken.refreshToken : null;
  }

  /**
   * Удаляет токены пользователя
   * @param userId - ID пользователя
   */
  removeUserTokens(userId: string): void {
    this.tokens.delete(userId);
  }

  /**
   * Очищает все токены (полезно для тестирования)
   */
  clearAllTokens(): void {
    this.tokens.clear();
  }

  /**
   * Возвращает количество сохранённых пользователей
   * @returns Количество пользователей
   */
  getUsersCount(): number {
    return this.tokens.size;
  }
}

// Экспортируем единственный экземпляр сервиса
export const tokenService = new TokenService();
