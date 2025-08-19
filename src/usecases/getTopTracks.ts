import { spotifyService } from "../services/spotifyService";
import { TopTracksResponse } from "../types";

/**
 * Use-case для получения топ-треков пользователя
 * Содержит бизнес-логику получения и преобразования данных
 */
export class GetTopTracksUseCase {
  /**
   * Получает топ-треки пользователя за указанный период
   * @param spotifyToken - Spotify access token
   * @param timeRange - Период для анализа ('short_term' - последний месяц, 'medium_term' - полгода, 'long_term' - год)
   * @param limit - Количество треков (по умолчанию 10)
   * @param offset - Смещение для пагинации (по умолчанию 0)
   * @returns Отформатированный список топ-треков
   */
  async execute(
    spotifyToken: string,
    timeRange: "short_term" | "medium_term" | "long_term" = "short_term",
    limit: number = 10,
    offset: number = 0
  ): Promise<TopTracksResponse> {
    try {
      // Получаем топ-треки от Spotify API используя переданный токен
      // Если это мок-токен, сервис автоматически вернет мок данные
      const spotifyResponse = await spotifyService.getUserTopTracks(
        spotifyToken,
        timeRange,
        Math.min(limit, 50), // Spotify API ограничивает до 50 треков за запрос
        offset
      );

      // Преобразуем данные в наш формат
      const tracks = spotifyResponse.items.map((track) => ({
        id: track.id,
        name: track.name,
        artists: track.artists.map((artist) => ({
          id: artist.id,
          name: artist.name,
        })),
        album: {
          id: track.album.id,
          name: track.album.name,
          imageUrl:
            track.album.images.length > 0 ? track.album.images[0].url : "",
        },
        duration_ms: track.duration_ms,
        popularity: track.popularity,
        external_urls: {
          spotify: track.external_urls.spotify,
        },
        preview_url: track.preview_url,
      }));

      return {
        tracks,
        total: spotifyResponse.total,
        limit: Math.min(limit, 50),
        offset,
        timeRange,
      };
    } catch (error) {
      console.error("Error in GetTopTracksUseCase:", error);
      throw error;
    }
  }
}

// Экспортируем экземпляр use-case
export const getTopTracksUseCase = new GetTopTracksUseCase();
