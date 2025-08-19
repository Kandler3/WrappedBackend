import { getTopGenresUseCase } from "./getTopGenres";
import { TopGenresTimelineResponse } from "../types";
import { mockTopGenresTimelineResponse, isMockToken } from "../data/mockData";

/**
 * Use-case для получения временной шкалы топ-жанров пользователя
 * Анализирует изменения в предпочтениях жанров за разные периоды времени
 */
export class GetTopGenresTimelineUseCase {
  /**
   * Получает временную шкалу топ-жанров
   * Берет 3 самых популярных жанра из medium_term и показывает их проценты во всех периодах
   * @param spotifyToken - Spotify access token
   * @param limit - Максимальное количество исполнителей для анализа жанров (по умолчанию 50)
   * @returns Временная шкала топ-жанров с процентами для каждого периода
   */
  async execute(
    spotifyToken: string,
    limit: number = 50
  ): Promise<TopGenresTimelineResponse> {
    try {
      // Проверяем, является ли это мок-токеном
      if (isMockToken(spotifyToken)) {
        return mockTopGenresTimelineResponse;
      }
      // Получаем топ-жанры для всех временных периодов параллельно
      const [longTermGenres, mediumTermGenres, shortTermGenres] =
        await Promise.all([
          getTopGenresUseCase.execute(spotifyToken, "long_term", limit),
          getTopGenresUseCase.execute(spotifyToken, "medium_term", limit),
          getTopGenresUseCase.execute(spotifyToken, "short_term", limit),
        ]);

      // Берем 3 самых популярных жанра из medium_term
      const topThreeGenres = mediumTermGenres.genres.slice(0, 3);

      // Создаем карты для быстрого поиска процентов жанров
      const longTermMap = new Map(
        longTermGenres.genres.map((g) => [g.genre, g.percent])
      );
      const mediumTermMap = new Map(
        mediumTermGenres.genres.map((g) => [g.genre, g.percent])
      );
      const shortTermMap = new Map(
        shortTermGenres.genres.map((g) => [g.genre, g.percent])
      );

      // Формируем результат с процентами для каждого периода
      const timeline = topThreeGenres.map((genreInfo) => {
        const genre = genreInfo.genre;
        return {
          genre,
          percentages: [
            longTermMap.get(genre) || 0, // long_term
            mediumTermMap.get(genre) || 0, // medium_term
            shortTermMap.get(genre) || 0, // short_term
          ] as [number, number, number],
        };
      });

      return {
        timeline,
        periods: ["long_term", "medium_term", "short_term"],
        totalArtistsAnalyzed: {
          long_term: longTermGenres.totalArtists,
          medium_term: mediumTermGenres.totalArtists,
          short_term: shortTermGenres.totalArtists,
        },
        baselineGenres: topThreeGenres.length,
      };
    } catch (error) {
      console.error("Error in GetTopGenresTimelineUseCase:", error);
      throw error;
    }
  }
}

// Экспортируем экземпляр use-case
export const getTopGenresTimelineUseCase = new GetTopGenresTimelineUseCase();
