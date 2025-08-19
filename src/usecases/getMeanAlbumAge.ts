import { spotifyService } from "../services/spotifyService";
import { getAlbumInfoUseCase } from "./getAlbumInfo";
import { MeanAlbumAgeResponse } from "../types";
import { mockMeanAlbumAgeResponse, isMockToken } from "../data/mockData";

/**
 * Use-case для получения среднего возраста альбомов из топ-треков пользователя
 * Получает топ-50 треков, извлекает уникальные альбомы и считает их средний возраст
 */
export class GetMeanAlbumAgeUseCase {
  /**
   * Рассчитывает средний возраст альбомов из топ-треков пользователя
   * @param spotifyToken - Spotify access token
   * @param timeRange - Период для анализа ('short_term' - последний месяц, 'medium_term' - полгода, 'long_term' - год)
   * @returns Информация о среднем возрасте альбомов
   */
  async execute(
    spotifyToken: string,
    timeRange: "short_term" | "medium_term" | "long_term" = "short_term"
  ): Promise<MeanAlbumAgeResponse> {
    try {
      // Проверяем, является ли это мок-токеном
      if (isMockToken(spotifyToken)) {
        return mockMeanAlbumAgeResponse[timeRange];
      }
      // Получаем топ-50 треков пользователя
      const topTracksResponse = await spotifyService.getUserTopTracks(
        spotifyToken,
        timeRange,
        50, // максимум 50 треков
        0
      );

      // Извлекаем уникальные альбомы из треков
      const uniqueAlbums = new Map<
        string,
        { name: string; trackCount: number }
      >();

      topTracksResponse.items.forEach((track) => {
        const albumId = track.album.id;
        const albumName = track.album.name;

        if (uniqueAlbums.has(albumId)) {
          uniqueAlbums.get(albumId)!.trackCount++;
        } else {
          uniqueAlbums.set(albumId, { name: albumName, trackCount: 1 });
        }
      });

      // Получаем подробную информацию для каждого уникального альбома
      const albumsInfo = [];
      const currentDate = new Date();

      for (const [albumId, albumData] of uniqueAlbums) {
        try {
          const albumInfo = await getAlbumInfoUseCase.execute(
            spotifyToken,
            albumId
          );

          // Парсим дату релиза
          const releaseDate = new Date(albumInfo.release_date);

          // Считаем возраст альбома в годах
          const ageInMilliseconds =
            currentDate.getTime() - releaseDate.getTime();
          const ageInYears = ageInMilliseconds / (365 * 24 * 60 * 60 * 1000);

          albumsInfo.push({
            albumId,
            albumName: albumData.name,
            releaseDate: albumInfo.release_date,
            ageInYears: Math.round(ageInYears * 100) / 100, // округляем до 2 знаков
            trackCount: albumData.trackCount,
          });

          // Небольшая задержка между запросами чтобы не превысить rate limit
          await new Promise((resolve) => setTimeout(resolve, 100));
        } catch (error) {
          console.warn(`Failed to get album info for ${albumId}:`, error);
          // Пропускаем альбомы, которые не удалось получить
        }
      }

      // Считаем средний возраст альбомов (взвешенный по количеству треков)
      let totalWeightedAge = 0;
      let totalTracks = 0;

      albumsInfo.forEach((album) => {
        totalWeightedAge += album.ageInYears * album.trackCount;
        totalTracks += album.trackCount;
      });

      const meanAgeInYears =
        totalTracks > 0 ? totalWeightedAge / totalTracks : 0;
      const meanAgeYears = Math.floor(meanAgeInYears);
      const meanAgeMonths = Math.round((meanAgeInYears - meanAgeYears) * 12);

      return {
        meanAge: {
          years: meanAgeYears,
          months: meanAgeMonths,
        },
        timeRange,
        albumsAnalyzed: albumsInfo.length,
        totalTracks: totalTracks,
      };
    } catch (error) {
      console.error("Error in GetMeanAlbumAgeUseCase:", error);
      throw error;
    }
  }
}

// Экспортируем экземпляр use-case
export const getMeanAlbumAgeUseCase = new GetMeanAlbumAgeUseCase();
