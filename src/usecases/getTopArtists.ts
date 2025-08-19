import { spotifyService } from "../services/spotifyService";
import { TopArtistsResponse } from "../types";

/**
 * Use-case для получения топ-исполнителей пользователя
 * Содержит бизнес-логику получения и преобразования данных
 */
export class GetTopArtistsUseCase {
  /**
   * Получает топ-исполнителей пользователя за указанный период
   * @param spotifyToken - Spotify access token
   * @param timeRange - Период для анализа ('short_term' - последний месяц, 'medium_term' - полгода, 'long_term' - год)
   * @param limit - Количество исполнителей (по умолчанию 10)
   * @param offset - Смещение для пагинации (по умолчанию 0)
   * @returns Отформатированный список топ-исполнителей
   */
  async execute(
    spotifyToken: string,
    timeRange: "short_term" | "medium_term" | "long_term" = "short_term",
    limit: number = 10,
    offset: number = 0
  ): Promise<TopArtistsResponse> {
    try {
      // Получаем топ-исполнителей от Spotify API используя переданный токен
      // Если это мок-токен, сервис автоматически вернет мок данные
      const spotifyResponse = await spotifyService.getUserTopArtists(
        spotifyToken,
        timeRange,
        Math.min(limit, 50), // Spotify API ограничивает до 50 исполнителей за запрос
        offset
      );

      // Преобразуем данные в наш формат
      const artists = spotifyResponse.items.map((artist) => ({
        id: artist.id,
        name: artist.name,
        genres: artist.genres,
        images: artist.images,
        external_urls: {
          spotify: artist.external_urls.spotify,
        },
        followers: {
          total: artist.followers.total,
        },
        popularity: artist.popularity,
      }));

      return {
        artists,
        total: spotifyResponse.total,
        limit: Math.min(limit, 50),
        offset,
        timeRange,
      };
    } catch (error) {
      console.error("Error in GetTopArtistsUseCase:", error);
      throw error;
    }
  }
}

// Экспортируем экземпляр use-case
export const getTopArtistsUseCase = new GetTopArtistsUseCase();
