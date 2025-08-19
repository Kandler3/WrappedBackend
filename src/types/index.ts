// Spotify API типы
export interface SpotifyTokenResponse {
  access_token: string;
  token_type: "Bearer";
  scope: string;
  expires_in: number;
  refresh_token?: string;
}

export interface SpotifyRefreshTokenResponse {
  access_token: string;
  token_type: "Bearer";
  scope: string;
  expires_in: number;
}

export interface SpotifyUser {
  id: string;
  display_name: string;
  email: string;
  images: Array<{
    url: string;
    height?: number;
    width?: number;
  }>;
  followers: {
    total: number;
  };
  country: string;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  genres: string[];
  images: Array<{
    url: string;
    height?: number;
    width?: number;
  }>;
  external_urls: {
    spotify: string;
  };
  followers: {
    href?: string | null;
    total: number;
  };
  popularity: number;
  type: "artist";
  uri: string;
  href: string;
}

export interface SpotifyAlbum {
  id: string;
  name: string;
  images: Array<{
    url: string;
    height?: number;
    width?: number;
  }>;
  release_date: string;
  external_urls: {
    spotify: string;
  };
  artists: Array<{
    id: string;
    name: string;
    external_urls: {
      spotify: string;
    };
  }>;
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: SpotifyArtist[];
  album: SpotifyAlbum;
  duration_ms: number;
  popularity: number;
  explicit: boolean;
  external_urls: {
    spotify: string;
  };
  preview_url: string | null;
  track_number: number;
}

export interface SpotifyTopItemsResponse<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
  href: string;
  previous: string | null;
  next: string | null;
}

// Наши внутренние типы
export interface UserToken {
  userId: string;
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
}

// Простые Spotify токены для фронтенда
export interface SpotifyTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface TopTracksResponse {
  tracks: Array<{
    id: string;
    name: string;
    artists: Array<{
      id: string;
      name: string;
    }>;
    album: {
      id: string;
      name: string;
      imageUrl: string;
    };
    duration_ms: number;
    popularity: number;
    external_urls: {
      spotify: string;
    };
    preview_url: string | null;
  }>;
  total: number;
  limit: number;
  offset: number;
  timeRange: "short_term" | "medium_term" | "long_term";
}

export interface TopArtistsResponse {
  artists: Array<{
    id: string;
    name: string;
    genres: string[];
    images: Array<{
      url: string;
      height?: number;
      width?: number;
    }>;
    external_urls: {
      spotify: string;
    };
    followers: {
      total: number;
    };
    popularity: number;
  }>;
  total: number;
  limit: number;
  offset: number;
  timeRange: "short_term" | "medium_term" | "long_term";
  filter?: {
    genre: string;
    totalProcessed: number;
  };
}

export interface TopGenresResponse {
  genres: Array<{
    genre: string;
    percent: number;
  }>;
  timeRange: "short_term" | "medium_term" | "long_term";
  totalArtists: number;
  totalGenres: number;
}

export interface TopGenresTimelineResponse {
  timeline: Array<{
    genre: string;
    percentages: [number, number, number]; // [long_term, medium_term, short_term]
  }>;
  periods: ["long_term", "medium_term", "short_term"];
  totalArtistsAnalyzed: {
    long_term: number;
    medium_term: number;
    short_term: number;
  };
  baselineGenres: number;
}

export interface MeanTrackDurationResponse {
  meanDuration: {
    milliseconds: number;
    seconds: number;
    formatted: string; // в формате "3:45"
  };
  timeRange: "short_term" | "medium_term" | "long_term";
  tracksAnalyzed: number;
  totalTracks: number;
}

export interface MeanAlbumAgeResponse {
  meanAge: {
    years: number;
    months: number;
  };
  timeRange: "short_term" | "medium_term" | "long_term";
  albumsAnalyzed: number;
  totalTracks: number;
}

export interface AlbumResponse {
  id: string;
  name: string;
  artists: Array<{
    id: string;
    name: string;
    external_urls: {
      spotify: string;
    };
  }>;
  images: Array<{
    url: string;
    height?: number;
    width?: number;
  }>;
  release_date: string;
  release_date_precision: "year" | "month" | "day";
  total_tracks: number;
  album_type: "album" | "single" | "compilation";
  external_urls: {
    spotify: string;
  };
  genres: string[];
  label: string;
  popularity: number;
  copyrights: Array<{
    text: string;
    type: string;
  }>;
  tracks: {
    items: Array<{
      id: string;
      name: string;
      artists: Array<{
        id: string;
        name: string;
        external_urls: {
          spotify: string;
        };
      }>;
      duration_ms: number;
      explicit: boolean;
      preview_url: string | null;
      track_number: number;
      external_urls: {
        spotify: string;
      };
    }>;
    total: number;
    limit: number;
    offset: number;
  };
}

export interface AuthResponse {
  success: boolean;
  redirectUrl?: string;
  error?: string;
}

// Расширенный Request с Spotify токеном
export interface AuthenticatedRequest {
  spotifyToken?: string;
}

// Типы ошибок
export interface SpotifyApiError {
  error: {
    status: number;
    message: string;
  };
}

export class TokenExpiredError extends Error {
  constructor(message = "Token has expired") {
    super(message);
    this.name = "TokenExpiredError";
  }
}

export class SpotifyApiRequestError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public spotifyError?: SpotifyApiError
  ) {
    super(message);
    this.name = "SpotifyApiRequestError";
  }
}

export class UnauthorizedError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "UnauthorizedError";
  }
}
