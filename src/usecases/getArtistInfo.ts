import { spotifyService } from "../services/spotifyService";
import { SpotifyArtist } from "../types";

/**
 * Use case для получения информации об артисте
 * Дублирует функциональность Spotify API GET /artists/{id}
 */
export class GetArtistInfoUseCase {
  /**
   * Получает информацию об артисте по его Spotify ID
   * @param accessToken - Токен доступа к Spotify API
   * @param artistId - ID артиста в Spotify
   * @returns Информация об артисте
   */
  async execute(accessToken: string, artistId: string): Promise<SpotifyArtist> {
    if (!artistId || typeof artistId !== "string") {
      throw new Error("Artist ID is required and must be a string");
    }

    // Получаем информацию об артисте через Spotify API
    const artist = await spotifyService.getArtist(accessToken, artistId);

    return artist;
  }
}

// Экспортируем экземпляр use case
export const getArtistInfoUseCase = new GetArtistInfoUseCase();
