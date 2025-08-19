import { getTopArtistsUseCase } from "./getTopArtists";
import { TopArtistsResponse } from "../types";
import { mockTopArtistsByGenre, isMockToken } from "../data/mockData";

/**
 * Use-case для получения топ-исполнителей пользователя по конкретному жанру
 * Использует существующий GetTopArtistsUseCase и фильтрует результаты по жанру
 */
export class GetTopArtistsByGenreUseCase {
  /**
   * Получает топ-исполнителей пользователя с фильтрацией по жанру
   * @param spotifyToken - Spotify access token
   * @param genre - Жанр для фильтрации
   * @param timeRange - Период для анализа ('short_term' - последний месяц, 'medium_term' - полгода, 'long_term' - год)
   * @param limit - Количество исполнителей (максимум 50)
   * @param offset - Смещение для пагинации (по умолчанию 0)
   * @returns Отфильтрованный список топ-исполнителей по жанру
   */
  async execute(
    spotifyToken: string,
    genre: string,
    timeRange: "short_term" | "medium_term" | "long_term" = "short_term",
    limit: number = 10,
    offset: number = 0
  ): Promise<TopArtistsResponse> {
    try {
      // Приводим жанр к нижнему регистру для поиска
      const normalizedGenre = genre.toLowerCase().trim();

      if (!normalizedGenre) {
        throw new Error("Genre parameter cannot be empty");
      }

      // Проверяем, является ли это мок-токеном
      if (isMockToken(spotifyToken)) {
        const genreMockData = mockTopArtistsByGenre[normalizedGenre];
        if (genreMockData && genreMockData[timeRange]) {
          const mockResponse = genreMockData[timeRange];
          // Применяем пагинацию к мок данным
          const startIndex = offset;
          const endIndex = Math.min(
            offset + limit,
            mockResponse.artists.length
          );
          const artists = mockResponse.artists.slice(startIndex, endIndex);

          return {
            ...mockResponse,
            artists,
            limit,
            offset,
            filter: {
              genre: genre, // Возвращаем оригинальный жанр, не нормализованный
              totalProcessed: mockResponse.filter.totalProcessed,
            },
          };
        }
        // Если данных для этого жанра нет, возвращаем пустой ответ
        return {
          artists: [],
          total: 0,
          limit,
          offset,
          timeRange,
          filter: {
            genre: genre,
            totalProcessed: 10,
          },
        };
      }

      const filteredArtists: any[] = [];
      let currentOffset = 0;
      let totalFound = 0;
      let totalProcessed = 0;
      const batchSize = 50; // Максимальный размер запроса к Spotify API

      // Продолжаем запрашивать артистов, пока не наберем нужное количество или не закончатся артисты
      while (filteredArtists.length < limit) {
        // Получаем очередную порцию топ-артистов
        const artistsResponse = await getTopArtistsUseCase.execute(
          spotifyToken,
          timeRange,
          batchSize,
          currentOffset
        );

        // Если больше нет артистов, прерываем цикл
        if (artistsResponse.artists.length === 0) {
          break;
        }

        totalProcessed += artistsResponse.artists.length;

        // Фильтруем артистов по жанру
        const matchingArtists = artistsResponse.artists.filter((artist) =>
          artist.genres.some((artistGenre) =>
            artistGenre.toLowerCase().includes(normalizedGenre)
          )
        );

        // Добавляем найденных артистов
        for (const artist of matchingArtists) {
          if (filteredArtists.length >= limit) {
            break;
          }

          // Проверяем offset - пропускаем артистов до нужного смещения
          if (totalFound >= offset) {
            filteredArtists.push(artist);
          }
          totalFound++;
        }

        // Увеличиваем offset для следующего запроса
        currentOffset += batchSize;

        // Если мы получили меньше артистов, чем запрашивали, значит это последняя порция
        if (artistsResponse.artists.length < batchSize) {
          break;
        }
      }

      return {
        artists: filteredArtists,
        total: totalFound, // Общее количество найденных артистов по жанру
        limit: limit,
        offset: offset,
        timeRange: timeRange,
        // Добавляем информацию о фильтрации
        filter: {
          genre: genre,
          totalProcessed: totalProcessed,
        },
      };
    } catch (error) {
      console.error("Error in GetTopArtistsByGenreUseCase:", error);
      throw error;
    }
  }
}

// Экспортируем экземпляр use-case
export const getTopArtistsByGenreUseCase = new GetTopArtistsByGenreUseCase();
