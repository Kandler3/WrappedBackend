import { getTopTracksUseCase } from "./getTopTracks";
import { MeanTrackDurationResponse } from "../types";
import { mockMeanTrackDurationResponse, isMockToken } from "../data/mockData";

/**
 * Use-case для получения средней продолжительности топ-треков пользователя
 * Содержит бизнес-логику получения топ-треков и вычисления средней продолжительности
 */
export class GetMeanTrackDurationUseCase {
  /**
   * Получает среднюю продолжительность топ-треков пользователя за указанный период
   * @param spotifyToken - Spotify access token
   * @param timeRange - Период для анализа ('short_term' - последний месяц, 'medium_term' - полгода, 'long_term' - год)
   * @returns Средняя продолжительность треков с дополнительной информацией
   */
  async execute(
    spotifyToken: string,
    timeRange: "short_term" | "medium_term" | "long_term" = "short_term"
  ): Promise<MeanTrackDurationResponse> {
    try {
      // Проверяем, является ли это мок-токеном
      if (isMockToken(spotifyToken)) {
        return mockMeanTrackDurationResponse[timeRange];
      }
      // Получаем топ 50 треков используя существующий юзкейс
      const topTracksResponse = await getTopTracksUseCase.execute(
        spotifyToken,
        timeRange,
        50, // максимальное количество треков для анализа
        0
      );

      const tracks = topTracksResponse.tracks;

      if (tracks.length === 0) {
        // Если треков нет, возвращаем нулевые значения
        return {
          meanDuration: {
            milliseconds: 0,
            seconds: 0,
            formatted: "0:00",
          },
          timeRange,
          tracksAnalyzed: 0,
          totalTracks: topTracksResponse.total,
        };
      }

      // Вычисляем среднюю продолжительность в миллисекундах
      const totalDurationMs = tracks.reduce(
        (sum, track) => sum + track.duration_ms,
        0
      );
      const meanDurationMs = Math.round(totalDurationMs / tracks.length);

      // Конвертируем в секунды
      const meanDurationSeconds = Math.round(meanDurationMs / 1000);

      // Форматируем в читаемый вид (минуты:секунды)
      const minutes = Math.floor(meanDurationSeconds / 60);
      const seconds = meanDurationSeconds % 60;
      const formatted = `${minutes}:${seconds.toString().padStart(2, "0")}`;

      return {
        meanDuration: {
          milliseconds: meanDurationMs,
          seconds: meanDurationSeconds,
          formatted,
        },
        timeRange,
        tracksAnalyzed: tracks.length,
        totalTracks: topTracksResponse.total,
      };
    } catch (error) {
      console.error("Error in GetMeanTrackDurationUseCase:", error);
      throw error;
    }
  }
}

// Экспортируем экземпляр use-case
export const getMeanTrackDurationUseCase = new GetMeanTrackDurationUseCase();
