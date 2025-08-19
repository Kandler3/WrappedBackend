import { spotifyService } from "../services/spotifyService";
import { AlbumResponse } from "../types";

/**
 * Use-case для получения информации об альбоме
 * Содержит бизнес-логику получения и преобразования данных об альбоме
 */
export class GetAlbumInfoUseCase {
  /**
   * Получает информацию об альбоме по его ID
   * @param spotifyToken - Spotify access token
   * @param albumId - ID альбома в Spotify
   * @param market - Рынок (код страны ISO 3166-1 alpha-2, например 'RU', 'US')
   * @returns Отформатированная информация об альбоме
   */
  async execute(
    spotifyToken: string,
    albumId: string,
    market?: string
  ): Promise<AlbumResponse> {
    try {
      // Получаем данные об альбоме от Spotify API
      const spotifyAlbum = await spotifyService.getAlbum(
        spotifyToken,
        albumId,
        market
      );

      // Преобразуем данные в наш формат
      const albumResponse: AlbumResponse = {
        id: spotifyAlbum.id,
        name: spotifyAlbum.name,
        artists: spotifyAlbum.artists.map((artist: any) => ({
          id: artist.id,
          name: artist.name,
          external_urls: {
            spotify: artist.external_urls.spotify,
          },
        })),
        images: spotifyAlbum.images.map((image: any) => ({
          url: image.url,
          height: image.height,
          width: image.width,
        })),
        release_date: spotifyAlbum.release_date,
        release_date_precision: spotifyAlbum.release_date_precision,
        total_tracks: spotifyAlbum.total_tracks,
        album_type: spotifyAlbum.album_type,
        external_urls: {
          spotify: spotifyAlbum.external_urls.spotify,
        },
        genres: spotifyAlbum.genres || [],
        label: spotifyAlbum.label,
        popularity: spotifyAlbum.popularity,
        copyrights: spotifyAlbum.copyrights.map((copyright: any) => ({
          text: copyright.text,
          type: copyright.type,
        })),
        tracks: {
          items: spotifyAlbum.tracks.items.map((track: any) => ({
            id: track.id,
            name: track.name,
            artists: track.artists.map((artist: any) => ({
              id: artist.id,
              name: artist.name,
              external_urls: {
                spotify: artist.external_urls.spotify,
              },
            })),
            duration_ms: track.duration_ms,
            explicit: track.explicit,
            preview_url: track.preview_url,
            track_number: track.track_number,
            external_urls: {
              spotify: track.external_urls.spotify,
            },
          })),
          total: spotifyAlbum.tracks.total,
          limit: spotifyAlbum.tracks.limit,
          offset: spotifyAlbum.tracks.offset,
        },
      };

      return albumResponse;
    } catch (error) {
      console.error("Error in GetAlbumInfoUseCase:", error);
      throw error;
    }
  }
}

// Экспортируем экземпляр use-case
export const getAlbumInfoUseCase = new GetAlbumInfoUseCase();
