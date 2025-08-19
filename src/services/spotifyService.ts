import axios, { AxiosResponse } from "axios";
import { config } from "../config/config";
import { tokenService } from "./tokenService";
import {
  SpotifyTokenResponse,
  SpotifyRefreshTokenResponse,
  SpotifyTopItemsResponse,
  SpotifyTrack,
  SpotifyArtist,
  SpotifyUser,
  SpotifyApiError,
  SpotifyApiRequestError,
  TokenExpiredError,
} from "../types";
import {
  mockTopTracks,
  mockTopArtists,
  mockArtistsInfo,
  mockTopArtistsByGenre,
  isMockToken,
} from "../data/mockData";

/**
 * Сервис для работы с Spotify Web API
 */
class SpotifyService {
  private readonly apiBaseUrl = config.spotify.apiBaseUrl;
  private readonly tokenUrl = config.spotify.tokenUrl;

  /**
   * Получает URL для авторизации пользователя
   * @param state - Состояние для защиты от CSRF
   * @returns URL для редиректа пользователя
   */
  getAuthUrl(state: string): string {
    const params = new URLSearchParams({
      response_type: "code",
      client_id: config.spotify.clientId,
      scope: config.spotify.scopes,
      redirect_uri: config.spotify.redirectUri,
      state,
    });

    return `${config.spotify.authUrl}?${params.toString()}`;
  }

  /**
   * Обменивает authorization code на access и refresh токены
   * @param code - Authorization code от Spotify
   * @returns Токены от Spotify
   */
  async exchangeCodeForTokens(code: string): Promise<SpotifyTokenResponse> {
    try {
      const response: AxiosResponse<SpotifyTokenResponse> = await axios.post(
        this.tokenUrl,
        new URLSearchParams({
          grant_type: "authorization_code",
          code,
          redirect_uri: config.spotify.redirectUri,
        }),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Basic ${Buffer.from(
              `${config.spotify.clientId}:${config.spotify.clientSecret}`
            ).toString("base64")}`,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error(
        "Error exchanging code for tokens:",
        error.response?.data || error.message
      );
      throw new SpotifyApiRequestError(
        "Failed to exchange code for tokens",
        error.response?.status || 500,
        error.response?.data
      );
    }
  }

  /**
   * Обновляет access token используя refresh token
   * @param refreshToken - Refresh token
   * @returns Новый access token
   */
  async refreshAccessToken(
    refreshToken: string
  ): Promise<SpotifyRefreshTokenResponse> {
    try {
      const response: AxiosResponse<SpotifyRefreshTokenResponse> =
        await axios.post(
          this.tokenUrl,
          new URLSearchParams({
            grant_type: "refresh_token",
            refresh_token: refreshToken,
          }),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
              Authorization: `Basic ${Buffer.from(
                `${config.spotify.clientId}:${config.spotify.clientSecret}`
              ).toString("base64")}`,
            },
          }
        );

      return response.data;
    } catch (error: any) {
      console.error(
        "Error refreshing access token:",
        error.response?.data || error.message
      );
      throw new SpotifyApiRequestError(
        "Failed to refresh access token",
        error.response?.status || 500,
        error.response?.data
      );
    }
  }

  /**
   * Получает информацию о текущем пользователе
   * @param accessToken - Access token пользователя
   * @returns Информация о пользователе
   */
  async getCurrentUser(accessToken: string): Promise<SpotifyUser> {
    try {
      const response: AxiosResponse<SpotifyUser> = await axios.get(
        `${this.apiBaseUrl}/me`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      this.handleApiError(error, "Failed to get current user");
      throw error; // TypeScript требует этот throw после функции, которая может не возвращать
    }
  }

  /**
   * Получает топ-треки пользователя
   * @param accessToken - Access token пользователя
   * @param timeRange - Временной диапазон ('short_term', 'medium_term', 'long_term')
   * @param limit - Количество треков (макс. 50)
   * @param offset - Смещение для пагинации
   * @returns Топ-треки пользователя
   */
  async getUserTopTracks(
    accessToken: string,
    timeRange: "short_term" | "medium_term" | "long_term" = "short_term",
    limit: number = 10,
    offset: number = 0
  ): Promise<SpotifyTopItemsResponse<SpotifyTrack>> {
    // Проверяем, является ли это мок-токеном
    if (isMockToken(accessToken)) {
      // Возвращаем мок данные с учетом пагинации
      const startIndex = offset;
      const endIndex = Math.min(offset + limit, mockTopTracks.items.length);
      const tracks = mockTopTracks.items.slice(startIndex, endIndex);

      return {
        ...mockTopTracks,
        items: tracks,
        limit,
        offset,
        next:
          endIndex < mockTopTracks.items.length
            ? `https://api.spotify.com/v1/me/top/tracks?offset=${endIndex}&limit=${limit}`
            : null,
        previous:
          offset > 0
            ? `https://api.spotify.com/v1/me/top/tracks?offset=${Math.max(
                0,
                offset - limit
              )}&limit=${limit}`
            : null,
      };
    }

    try {
      const params = new URLSearchParams({
        time_range: timeRange,
        limit: limit.toString(),
        offset: offset.toString(),
      });

      const response: AxiosResponse<SpotifyTopItemsResponse<SpotifyTrack>> =
        await axios.get(
          `${this.apiBaseUrl}/me/top/tracks?${params.toString()}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

      return response.data;
    } catch (error: any) {
      this.handleApiError(error, "Failed to get user top tracks");
      throw error;
    }
  }

  /**
   * Получает топ-исполнителей пользователя
   * @param accessToken - Access token пользователя
   * @param timeRange - Временной диапазон ('short_term', 'medium_term', 'long_term')
   * @param limit - Количество исполнителей (макс. 50)
   * @param offset - Смещение для пагинации
   * @returns Топ-исполнители пользователя
   */
  async getUserTopArtists(
    accessToken: string,
    timeRange: "short_term" | "medium_term" | "long_term" = "short_term",
    limit: number = 10,
    offset: number = 0
  ): Promise<SpotifyTopItemsResponse<SpotifyArtist>> {
    // Проверяем, является ли это мок-токеном
    if (isMockToken(accessToken)) {
      // Возвращаем мок данные с учетом пагинации
      const startIndex = offset;
      const endIndex = Math.min(offset + limit, mockTopArtists.items.length);
      const artists = mockTopArtists.items.slice(startIndex, endIndex);

      return {
        ...mockTopArtists,
        items: artists,
        limit,
        offset,
        next:
          endIndex < mockTopArtists.items.length
            ? `https://api.spotify.com/v1/me/top/artists?offset=${endIndex}&limit=${limit}`
            : null,
        previous:
          offset > 0
            ? `https://api.spotify.com/v1/me/top/artists?offset=${Math.max(
                0,
                offset - limit
              )}&limit=${limit}`
            : null,
      };
    }

    try {
      const params = new URLSearchParams({
        time_range: timeRange,
        limit: limit.toString(),
        offset: offset.toString(),
      });

      const response: AxiosResponse<SpotifyTopItemsResponse<SpotifyArtist>> =
        await axios.get(
          `${this.apiBaseUrl}/me/top/artists?${params.toString()}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

      return response.data;
    } catch (error: any) {
      this.handleApiError(error, "Failed to get user top artists");
      throw error;
    }
  }

  /**
   * Получает информацию об артисте по его ID
   * @param accessToken - Access token пользователя
   * @param artistId - ID артиста в Spotify
   * @returns Информация об артисте
   */
  async getArtist(
    accessToken: string,
    artistId: string
  ): Promise<SpotifyArtist> {
    // Проверяем, является ли это мок-токеном
    if (isMockToken(accessToken)) {
      const mockArtist = mockArtistsInfo[artistId];
      if (mockArtist) {
        return mockArtist;
      }
      // Если исполнитель не найден в моках, возвращаем ошибку
      throw new SpotifyApiRequestError(
        `Artist with id ${artistId} not found in mock data`,
        404
      );
    }

    try {
      const response: AxiosResponse<SpotifyArtist> = await axios.get(
        `${this.apiBaseUrl}/artists/${artistId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      this.handleApiError(error, "Failed to get artist");
      throw error;
    }
  }

  /**
   * Получает информацию об альбоме по его ID
   * @param accessToken - Access token пользователя
   * @param albumId - ID альбома в Spotify
   * @param market - Рынок (опционально)
   * @returns Информация об альбоме
   */
  async getAlbum(
    accessToken: string,
    albumId: string,
    market?: string
  ): Promise<any> {
    try {
      const params = new URLSearchParams();
      if (market) {
        params.set("market", market);
      }

      const url = `${this.apiBaseUrl}/albums/${albumId}${
        params.toString() ? "?" + params.toString() : ""
      }`;

      const response: AxiosResponse<any> = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      return response.data;
    } catch (error: any) {
      this.handleApiError(error, "Failed to get album");
      throw error;
    }
  }

  /**
   * Получает действующий access token для пользователя
   * Автоматически обновляет токен, если он истёк
   * @param userId - ID пользователя
   * @returns Действующий access token
   */
  async getValidAccessToken(userId: string): Promise<string> {
    const userTokens = tokenService.getUserTokens(userId);
    if (!userTokens) {
      throw new TokenExpiredError("User not found or tokens expired");
    }

    // Если токен ещё действует, возвращаем его
    if (!tokenService.isTokenExpired(userId)) {
      return userTokens.accessToken;
    }

    // Если токен истёк, обновляем его
    try {
      const refreshResponse = await this.refreshAccessToken(
        userTokens.refreshToken
      );
      tokenService.updateAccessToken(
        userId,
        refreshResponse.access_token,
        refreshResponse.expires_in
      );
      return refreshResponse.access_token;
    } catch (error) {
      // Если не удалось обновить токен, удаляем пользователя
      tokenService.removeUserTokens(userId);
      throw new TokenExpiredError(
        "Failed to refresh token, user needs to re-authenticate"
      );
    }
  }

  /**
   * Обрабатывает ошибки от Spotify API
   * @param error - Ошибка от axios
   * @param defaultMessage - Сообщение по умолчанию
   */
  private handleApiError(error: any, defaultMessage: string): void {
    const status = error.response?.status;
    const data = error.response?.data as SpotifyApiError;

    console.error(`Spotify API Error: ${defaultMessage}`, {
      status,
      data: data || error.message,
    });

    if (status === 401) {
      throw new TokenExpiredError("Access token expired or invalid");
    }

    throw new SpotifyApiRequestError(
      data?.error?.message || defaultMessage,
      status || 500,
      data
    );
  }
}

// Экспортируем единственный экземпляр сервиса
export const spotifyService = new SpotifyService();
