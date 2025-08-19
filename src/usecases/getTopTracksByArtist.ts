import { getTopTracksUseCase } from "./getTopTracks";
import { TopTracksResponse } from "../types";
import { mockTopTracksByArtist, isMockToken } from "../data/mockData";

/**
 * Use-case для получения топ-треков конкретного исполнителя
 * Использует существующий GetTopTracksUseCase для поиска треков указанного исполнителя
 */
export class GetTopTracksByArtistUseCase {
  /**
   * Получает топ-треки указанного исполнителя
   * @param spotifyToken - Spotify access token
   * @param artistId - ID исполнителя в Spotify
   * @param timeRange - Период для анализа ('short_term' - последний месяц, 'medium_term' - полгода, 'long_term' - год)
   * @param limit - Количество треков исполнителя (по умолчанию 10)
   * @param offset - Смещение для пагинации (по умолчанию 0)
   * @returns Отформатированный список топ-треков исполнителя
   */
  async execute(
    spotifyToken: string,
    artistId: string,
    timeRange: "short_term" | "medium_term" | "long_term" = "short_term",
    limit: number = 10,
    offset: number = 0
  ): Promise<TopTracksResponse> {
    try {
      // Проверяем, является ли это мок-токеном
      if (isMockToken(spotifyToken)) {
        const artistMockData = mockTopTracksByArtist[artistId];
        if (artistMockData && artistMockData[timeRange]) {
          const mockResponse = artistMockData[timeRange];
          // Применяем пагинацию к мок данным
          const startIndex = offset;
          const endIndex = Math.min(offset + limit, mockResponse.tracks.length);
          const tracks = mockResponse.tracks.slice(startIndex, endIndex);

          return {
            ...mockResponse,
            tracks,
            limit,
            offset,
          };
        }
        // Если данных для этого исполнителя нет, возвращаем пустой ответ
        return {
          tracks: [],
          total: 0,
          limit,
          offset,
          timeRange,
        };
      }
      const artistTracks: TopTracksResponse["tracks"] = [];
      let currentOffset = 0;
      let totalProcessed = 0;
      const batchSize = 50; // Максимальный размер запроса к Spotify API

      // Пропускаем треки до offset
      let skipped = 0;

      // Продолжаем получать треки пока не наберем нужное количество или не закончатся треки
      while (artistTracks.length < limit) {
        // Получаем следующую партию топ-треков
        const topTracksResponse = await getTopTracksUseCase.execute(
          spotifyToken,
          timeRange,
          batchSize,
          currentOffset
        );

        // Если треков больше нет, выходим из цикла
        if (topTracksResponse.tracks.length === 0) {
          break;
        }

        // Фильтруем треки по исполнителю
        const filteredTracks = topTracksResponse.tracks.filter((track) =>
          track.artists.some((artist) => artist.id === artistId)
        );

        // Применяем offset - пропускаем нужное количество треков
        for (const track of filteredTracks) {
          if (skipped < offset) {
            skipped++;
            continue;
          }

          if (artistTracks.length < limit) {
            artistTracks.push(track);
          } else {
            break;
          }
        }

        totalProcessed += topTracksResponse.tracks.length;
        currentOffset += batchSize;

        // Если получили меньше треков чем запрашивали, значит больше нет треков
        if (topTracksResponse.tracks.length < batchSize) {
          break;
        }
      }

      return {
        tracks: artistTracks,
        total: artistTracks.length + skipped, // Общее количество найденных треков исполнителя
        limit,
        offset,
        timeRange,
      };
    } catch (error) {
      console.error("Error in GetTopTracksByArtistUseCase:", error);
      throw error;
    }
  }
}

// Экспортируем экземпляр use-case
export const getTopTracksByArtistUseCase = new GetTopTracksByArtistUseCase();
