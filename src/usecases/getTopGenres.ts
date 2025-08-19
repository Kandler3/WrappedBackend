import { getTopArtistsUseCase } from "./getTopArtists";
import { TopGenresResponse } from "../types";
import { mockTopGenresResponse, isMockToken } from "../data/mockData";

/**
 * Use-case для получения топ-жанров пользователя
 * Агрегирует жанры из топ-исполнителей и вычисляет проценты
 */
export class GetTopGenresUseCase {
  /**
   * Получает агрегированную статистику по жанрам пользователя
   * @param spotifyToken - Spotify access token
   * @param timeRange - Период для анализа ('short_term' - последний месяц, 'medium_term' - полгода, 'long_term' - год)
   * @param limit - Максимальное количество исполнителей для анализа (по умолчанию 50)
   * @returns Агрегированная статистика по жанрам с процентами
   */
  async execute(
    spotifyToken: string,
    timeRange: "short_term" | "medium_term" | "long_term" = "short_term",
    limit: number = 50
  ): Promise<TopGenresResponse> {
    try {
      // Проверяем, является ли это мок-токеном
      if (isMockToken(spotifyToken)) {
        return mockTopGenresResponse[timeRange];
      }
      // Получаем всех топ-исполнителей (максимально возможное количество)
      // Используем максимальный лимит для более точной статистики
      const topArtists = await getTopArtistsUseCase.execute(
        spotifyToken,
        timeRange,
        Math.min(limit, 50), // Spotify API ограничивает до 50 исполнителей за запрос
        0
      );

      // Собираем все жанры от всех исполнителей
      const genreCountMap = new Map<string, number>();
      let totalGenreOccurrences = 0;

      topArtists.artists.forEach((artist) => {
        artist.genres.forEach((genre) => {
          const currentCount = genreCountMap.get(genre) || 0;
          genreCountMap.set(genre, currentCount + 1);
          totalGenreOccurrences++;
        });
      });

      // Если нет жанров, возвращаем пустую статистику
      if (totalGenreOccurrences === 0) {
        return {
          genres: [],
          timeRange,
          totalArtists: topArtists.artists.length,
          totalGenres: 0,
        };
      }

      // Вычисляем проценты и сортируем по убыванию
      const genresWithPercents = Array.from(genreCountMap.entries())
        .map(([genre, count]) => ({
          genre,
          percent: Math.round((count / totalGenreOccurrences) * 100 * 10) / 10, // округляем до 1 знака после запятой
        }))
        .sort((a, b) => b.percent - a.percent);

      return {
        genres: genresWithPercents,
        timeRange,
        totalArtists: topArtists.artists.length,
        totalGenres: genreCountMap.size,
      };
    } catch (error) {
      console.error("Error in GetTopGenresUseCase:", error);
      throw error;
    }
  }
}

// Экспортируем экземпляр use-case
export const getTopGenresUseCase = new GetTopGenresUseCase();
