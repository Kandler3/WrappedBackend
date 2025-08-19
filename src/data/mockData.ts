import { SpotifyTopItemsResponse, SpotifyTrack, SpotifyArtist } from "../types";

/**
 * Мок данные для демонстрации функционала
 * Используются при запросах с accessToken = "mok1"
 */

export const mockTopTracks: SpotifyTopItemsResponse<SpotifyTrack> = {
  items: [
    {
      id: "mock_track_1",
      name: "Blinding Lights",
      artists: [
        {
          id: "mock_artist_1",
          name: "The Weeknd",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
          },
          followers: {
            href: null,
            total: 89000000,
          },
          popularity: 95,
          type: "artist",
          uri: "spotify:artist:1Xyo4u8uXC1ZmMpatF05PJ",
          href: "https://api.spotify.com/v1/artists/1Xyo4u8uXC1ZmMpatF05PJ",
        },
      ],
      album: {
        id: "mock_album_1",
        name: "After Hours",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273c5649add07ed3720be9d5526",
            height: 640,
            width: 640,
          },
        ],
        release_date: "2020-03-20",
        external_urls: {
          spotify: "https://open.spotify.com/album/4yP0hdKOZPNshxUOjY0cZj",
        },
        artists: [
          {
            id: "mock_artist_1",
            name: "The Weeknd",
            external_urls: {
              spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
            },
          },
        ],
      },
      duration_ms: 200040,
      popularity: 88,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/0VjIjW4GlUK7nI2q7v6ad1",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/9c0d7066c8e18ae8b72e26ee6f4a9e09f71afed7",
      track_number: 1,
    },
    {
      id: "mock_track_2",
      name: "Shape of You",
      artists: [
        {
          id: "mock_artist_2",
          name: "Ed Sheeran",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8be95a7f7b9a0e7e8b9b8b8b",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
          },
          followers: {
            href: null,
            total: 85000000,
          },
          popularity: 92,
          type: "artist",
          uri: "spotify:artist:6eUKZXaKkcviH0Ku9w2n3V",
          href: "https://api.spotify.com/v1/artists/6eUKZXaKkcviH0Ku9w2n3V",
        },
      ],
      album: {
        id: "mock_album_2",
        name: "÷ (Divide)",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
            height: 640,
            width: 640,
          },
        ],
        release_date: "2017-03-03",
        external_urls: {
          spotify: "https://open.spotify.com/album/3T4tUhGYeRNVUGevb0wThu",
        },
        artists: [
          {
            id: "mock_artist_2",
            name: "Ed Sheeran",
            external_urls: {
              spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
            },
          },
        ],
      },
      duration_ms: 233712,
      popularity: 85,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/ed5a443bc86176135ebca8a114f66f4d814d4c0c",
      track_number: 4,
    },
    {
      id: "mock_track_3",
      name: "Bohemian Rhapsody",
      artists: [
        {
          id: "mock_artist_3",
          name: "Queen",
          genres: ["classic rock", "glam rock", "rock"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5ebe4cea917b68726aadb4854b8",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d",
          },
          followers: {
            href: null,
            total: 45000000,
          },
          popularity: 88,
          type: "artist",
          uri: "spotify:artist:1dfeR4HaWDbWqFHLkxsg1d",
          href: "https://api.spotify.com/v1/artists/1dfeR4HaWDbWqFHLkxsg1d",
        },
      ],
      album: {
        id: "mock_album_3",
        name: "A Night at the Opera",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a",
            height: 640,
            width: 640,
          },
        ],
        release_date: "1975-11-21",
        external_urls: {
          spotify: "https://open.spotify.com/album/6X9k3hgV9OlVg2vZdyq4VY",
        },
        artists: [
          {
            id: "mock_artist_3",
            name: "Queen",
            external_urls: {
              spotify: "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d",
            },
          },
        ],
      },
      duration_ms: 354947,
      popularity: 90,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/4u7EnebtmKWzUH433cf5Qv",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/c7a7b6b7e4c7b7c7b7c7b7c7b7c7b7c7b7c7b7c7",
      track_number: 11,
    },
    {
      id: "mock_track_4",
      name: "Bad Guy",
      artists: [
        {
          id: "mock_artist_4",
          name: "Billie Eilish",
          genres: ["electropop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb71b8ad53b8a462aa9a777c67",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd8DAH",
          },
          followers: {
            href: null,
            total: 75000000,
          },
          popularity: 91,
          type: "artist",
          uri: "spotify:artist:6qqNVTkY8uBg9cP3Jd8DAH",
          href: "https://api.spotify.com/v1/artists/6qqNVTkY8uBg9cP3Jd8DAH",
        },
      ],
      album: {
        id: "mock_album_4",
        name: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273a9f6c04ba168640b48aa5795",
            height: 640,
            width: 640,
          },
        ],
        release_date: "2019-03-29",
        external_urls: {
          spotify: "https://open.spotify.com/album/0S0KGZnfBGSIssfF54WSJh",
        },
        artists: [
          {
            id: "mock_artist_4",
            name: "Billie Eilish",
            external_urls: {
              spotify: "https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd8DAH",
            },
          },
        ],
      },
      duration_ms: 194088,
      popularity: 87,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/2Fxmhks0bxGSBdJ92vM42m",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/2f5b7e7b7c7b7c7b7c7b7c7b7c7b7c7b7c7b7c7b",
      track_number: 2,
    },
    {
      id: "mock_track_5",
      name: "Levitating",
      artists: [
        {
          id: "mock_artist_5",
          name: "Dua Lipa",
          genres: ["dance pop", "pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb6b7bbafe30bbe30e3cf15ca4",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
          },
          followers: {
            href: null,
            total: 65000000,
          },
          popularity: 89,
          type: "artist",
          uri: "spotify:artist:6M2wZ9GZgrQXHCFfjv46we",
          href: "https://api.spotify.com/v1/artists/6M2wZ9GZgrQXHCFfjv46we",
        },
      ],
      album: {
        id: "mock_album_5",
        name: "Future Nostalgia",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24b7756c8a7cd4",
            height: 640,
            width: 640,
          },
        ],
        release_date: "2020-03-27",
        external_urls: {
          spotify: "https://open.spotify.com/album/7fJJK56U9fHixgO0HQkhtI",
        },
        artists: [
          {
            id: "mock_artist_5",
            name: "Dua Lipa",
            external_urls: {
              spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
            },
          },
        ],
      },
      duration_ms: 203064,
      popularity: 84,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/463CkQjx2Zk1yXoBuierM9",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/3f6b8e8c8d8c8d8c8d8c8d8c8d8c8d8c8d8c8d8c",
      track_number: 2,
    },
    {
      id: "mock_track_6",
      name: "Watermelon Sugar",
      artists: [
        {
          id: "mock_artist_6",
          name: "Harry Styles",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb26e8c7b3c3b3c3b3c3b3c3b3",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
          },
          followers: {
            href: null,
            total: 55000000,
          },
          popularity: 86,
          type: "artist",
          uri: "spotify:artist:6KImCVD70vtIoJWnq6nGn3",
          href: "https://api.spotify.com/v1/artists/6KImCVD70vtIoJWnq6nGn3",
        },
      ],
      album: {
        id: "mock_album_6",
        name: "Fine Line",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273f7db43292a6a99b21b51d5b4",
            height: 640,
            width: 640,
          },
        ],
        release_date: "2019-12-13",
        external_urls: {
          spotify: "https://open.spotify.com/album/7xV2TzoaVc0ycW7fwBwAml",
        },
        artists: [
          {
            id: "mock_artist_6",
            name: "Harry Styles",
            external_urls: {
              spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
            },
          },
        ],
      },
      duration_ms: 174000,
      popularity: 82,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/6UelLqGlWMcVH1E5c4H7lY",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/4g7c9d9e9f9e9f9e9f9e9f9e9f9e9f9e9f9e9f9e",
      track_number: 6,
    },
    {
      id: "mock_track_7",
      name: "As It Was",
      artists: [
        {
          id: "mock_artist_6",
          name: "Harry Styles",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb26e8c7b3c3b3c3b3c3b3c3b3",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
          },
          followers: {
            href: null,
            total: 55000000,
          },
          popularity: 86,
          type: "artist",
          uri: "spotify:artist:6KImCVD70vtIoJWnq6nGn3",
          href: "https://api.spotify.com/v1/artists/6KImCVD70vtIoJWnq6nGn3",
        },
      ],
      album: {
        id: "mock_album_7",
        name: "Harry's House",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
            height: 640,
            width: 640,
          },
        ],
        release_date: "2022-05-20",
        external_urls: {
          spotify: "https://open.spotify.com/album/5r36AJ6VOJtp00oxSkBZ5h",
        },
        artists: [
          {
            id: "mock_artist_6",
            name: "Harry Styles",
            external_urls: {
              spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
            },
          },
        ],
      },
      duration_ms: 167000,
      popularity: 95,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/4Dvkj6JhhA12EX05fT7y2e",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/5h8d0e0f0g0f0g0f0g0f0g0f0g0f0g0f0g0f0g0f",
      track_number: 1,
    },
    {
      id: "mock_track_8",
      name: "Good 4 U",
      artists: [
        {
          id: "mock_artist_7",
          name: "Olivia Rodrigo",
          genres: ["pop", "pop rock"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb3ccccb7ce2325190b5a10c73",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1McMsnEElThX1knmY4oliG",
          },
          followers: {
            href: null,
            total: 42000000,
          },
          popularity: 88,
          type: "artist",
          uri: "spotify:artist:1McMsnEElThX1knmY4oliG",
          href: "https://api.spotify.com/v1/artists/1McMsnEElThX1knmY4oliG",
        },
      ],
      album: {
        id: "mock_album_8",
        name: "SOUR",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a",
            height: 640,
            width: 640,
          },
        ],
        release_date: "2021-05-21",
        external_urls: {
          spotify: "https://open.spotify.com/album/6s84u2TUpR3wdUv4NgKA2j",
        },
        artists: [
          {
            id: "mock_artist_7",
            name: "Olivia Rodrigo",
            external_urls: {
              spotify: "https://open.spotify.com/artist/1McMsnEElThX1knmY4oliG",
            },
          },
        ],
      },
      duration_ms: 178147,
      popularity: 83,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/4ZtFanR9U6ndgddUvNcjcG",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/6i9e1f1g1h1g1h1g1h1g1h1g1h1g1h1g1h1g1h1g",
      track_number: 2,
    },
    {
      id: "mock_track_9",
      name: "Stay",
      artists: [
        {
          id: "mock_artist_8",
          name: "The Kid LAROI",
          genres: ["australian hip hop", "pop rap"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5ebf8e7c4a8c4a8c4a8c4a8c4a8",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/2tIP7SsRs7vjIcLrU85W8J",
          },
          followers: {
            href: null,
            total: 15000000,
          },
          popularity: 85,
          type: "artist",
          uri: "spotify:artist:2tIP7SsRs7vjIcLrU85W8J",
          href: "https://api.spotify.com/v1/artists/2tIP7SsRs7vjIcLrU85W8J",
        },
        {
          id: "mock_artist_9",
          name: "Justin Bieber",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a47ea40",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
          },
          followers: {
            href: null,
            total: 75000000,
          },
          popularity: 90,
          type: "artist",
          uri: "spotify:artist:1uNFoZAHBGtllmzznpCI3s",
          href: "https://api.spotify.com/v1/artists/1uNFoZAHBGtllmzznpCI3s",
        },
      ],
      album: {
        id: "mock_album_9",
        name: "Stay",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273d13e3e0a2b6a2b6a2b6a2b6a",
            height: 640,
            width: 640,
          },
        ],
        release_date: "2021-07-09",
        external_urls: {
          spotify: "https://open.spotify.com/album/21jF5jlMtzo94wbxmJ18aa",
        },
        artists: [
          {
            id: "mock_artist_8",
            name: "The Kid LAROI",
            external_urls: {
              spotify: "https://open.spotify.com/artist/2tIP7SsRs7vjIcLrU85W8J",
            },
          },
          {
            id: "mock_artist_9",
            name: "Justin Bieber",
            external_urls: {
              spotify: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
            },
          },
        ],
      },
      duration_ms: 141806,
      popularity: 89,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/7j0f2g2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h",
      track_number: 1,
    },
    {
      id: "mock_track_10",
      name: "Heat Waves",
      artists: [
        {
          id: "mock_artist_10",
          name: "Glass Animals",
          genres: ["indie pop", "indietronica"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb5b6a5b6a5b6a5b6a5b6a5b6a",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/4yvcSjfu4PC0CYQyLy4wSq",
          },
          followers: {
            href: null,
            total: 18000000,
          },
          popularity: 81,
          type: "artist",
          uri: "spotify:artist:4yvcSjfu4PC0CYQyLy4wSq",
          href: "https://api.spotify.com/v1/artists/4yvcSjfu4PC0CYQyLy4wSq",
        },
      ],
      album: {
        id: "mock_album_10",
        name: "Dreamland",
        images: [
          {
            url: "https://i.scdn.co/image/ab67616d0000b273e3e3e3e3e3e3e3e3e3e3e3e3",
            height: 640,
            width: 640,
          },
        ],
        release_date: "2020-08-07",
        external_urls: {
          spotify: "https://open.spotify.com/album/0adMXf8gkdp0FAXpI7Q90B",
        },
        artists: [
          {
            id: "mock_artist_10",
            name: "Glass Animals",
            external_urls: {
              spotify: "https://open.spotify.com/artist/4yvcSjfu4PC0CYQyLy4wSq",
            },
          },
        ],
      },
      duration_ms: 238805,
      popularity: 87,
      explicit: false,
      external_urls: {
        spotify: "https://open.spotify.com/track/02MWAaffLxlfxAUY7c5dvx",
      },
      preview_url:
        "https://p.scdn.co/mp3-preview/8k1g3h3i3j3i3j3i3j3i3j3i3j3i3j3i3j3i3j3i",
      track_number: 11,
    },
  ],
  total: 10,
  limit: 10,
  offset: 0,
  href: "https://api.spotify.com/v1/me/top/tracks",
  previous: null,
  next: null,
};

export const mockTopArtists: SpotifyTopItemsResponse<SpotifyArtist> = {
  items: [
    {
      id: "mock_artist_1",
      name: "The Weeknd",
      genres: ["canadian pop", "pop"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
      },
      followers: {
        href: null,
        total: 89000000,
      },
      popularity: 95,
      type: "artist",
      uri: "spotify:artist:1Xyo4u8uXC1ZmMpatF05PJ",
      href: "https://api.spotify.com/v1/artists/1Xyo4u8uXC1ZmMpatF05PJ",
    },
    {
      id: "mock_artist_9",
      name: "Justin Bieber",
      genres: ["canadian pop", "pop"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a47ea40",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
      },
      followers: {
        href: null,
        total: 75000000,
      },
      popularity: 90,
      type: "artist",
      uri: "spotify:artist:1uNFoZAHBGtllmzznpCI3s",
      href: "https://api.spotify.com/v1/artists/1uNFoZAHBGtllmzznpCI3s",
    },
    {
      id: "mock_artist_2",
      name: "Ed Sheeran",
      genres: ["pop", "uk pop"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5eb8be95a7f7b9a0e7e8b9b8b8b",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
      },
      followers: {
        href: null,
        total: 85000000,
      },
      popularity: 92,
      type: "artist",
      uri: "spotify:artist:6eUKZXaKkcviH0Ku9w2n3V",
      href: "https://api.spotify.com/v1/artists/6eUKZXaKkcviH0Ku9w2n3V",
    },
    {
      id: "mock_artist_4",
      name: "Billie Eilish",
      genres: ["electropop", "pop"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5eb71b8ad53b8a462aa9a777c67",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd8DAH",
      },
      followers: {
        href: null,
        total: 75000000,
      },
      popularity: 91,
      type: "artist",
      uri: "spotify:artist:6qqNVTkY8uBg9cP3Jd8DAH",
      href: "https://api.spotify.com/v1/artists/6qqNVTkY8uBg9cP3Jd8DAH",
    },
    {
      id: "mock_artist_5",
      name: "Dua Lipa",
      genres: ["dance pop", "pop", "uk pop"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5eb6b7bbafe30bbe30e3cf15ca4",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
      },
      followers: {
        href: null,
        total: 65000000,
      },
      popularity: 89,
      type: "artist",
      uri: "spotify:artist:6M2wZ9GZgrQXHCFfjv46we",
      href: "https://api.spotify.com/v1/artists/6M2wZ9GZgrQXHCFfjv46we",
    },
    {
      id: "mock_artist_3",
      name: "Queen",
      genres: ["classic rock", "glam rock", "rock"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5ebe4cea917b68726aadb4854b8",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d",
      },
      followers: {
        href: null,
        total: 45000000,
      },
      popularity: 88,
      type: "artist",
      uri: "spotify:artist:1dfeR4HaWDbWqFHLkxsg1d",
      href: "https://api.spotify.com/v1/artists/1dfeR4HaWDbWqFHLkxsg1d",
    },
    {
      id: "mock_artist_7",
      name: "Olivia Rodrigo",
      genres: ["pop", "pop rock"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5eb3ccccb7ce2325190b5a10c73",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/1McMsnEElThX1knmY4oliG",
      },
      followers: {
        href: null,
        total: 42000000,
      },
      popularity: 88,
      type: "artist",
      uri: "spotify:artist:1McMsnEElThX1knmY4oliG",
      href: "https://api.spotify.com/v1/artists/1McMsnEElThX1knmY4oliG",
    },
    {
      id: "mock_artist_6",
      name: "Harry Styles",
      genres: ["pop", "uk pop"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5eb26e8c7b3c3b3c3b3c3b3c3b3",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
      },
      followers: {
        href: null,
        total: 55000000,
      },
      popularity: 86,
      type: "artist",
      uri: "spotify:artist:6KImCVD70vtIoJWnq6nGn3",
      href: "https://api.spotify.com/v1/artists/6KImCVD70vtIoJWnq6nGn3",
    },
    {
      id: "mock_artist_8",
      name: "The Kid LAROI",
      genres: ["australian hip hop", "pop rap"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5ebf8e7c4a8c4a8c4a8c4a8c4a8",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/2tIP7SsRs7vjIcLrU85W8J",
      },
      followers: {
        href: null,
        total: 15000000,
      },
      popularity: 85,
      type: "artist",
      uri: "spotify:artist:2tIP7SsRs7vjIcLrU85W8J",
      href: "https://api.spotify.com/v1/artists/2tIP7SsRs7vjIcLrU85W8J",
    },
    {
      id: "mock_artist_10",
      name: "Glass Animals",
      genres: ["indie pop", "indietronica"],
      images: [
        {
          url: "https://i.scdn.co/image/ab6761610000e5eb5b6a5b6a5b6a5b6a5b6a5b6a",
          height: 640,
          width: 640,
        },
      ],
      external_urls: {
        spotify: "https://open.spotify.com/artist/4yvcSjfu4PC0CYQyLy4wSq",
      },
      followers: {
        href: null,
        total: 18000000,
      },
      popularity: 81,
      type: "artist",
      uri: "spotify:artist:4yvcSjfu4PC0CYQyLy4wSq",
      href: "https://api.spotify.com/v1/artists/4yvcSjfu4PC0CYQyLy4wSq",
    },
  ],
  total: 10,
  limit: 10,
  offset: 0,
  href: "https://api.spotify.com/v1/me/top/artists",
  previous: null,
  next: null,
};

/**
 * Мок данные для среднего возраста альбомов
 */
export const mockMeanAlbumAgeResponse = {
  short_term: {
    meanAge: {
      years: 3,
      months: 8,
    },
    timeRange: "short_term" as const,
    albumsAnalyzed: 18,
    totalTracks: 50,
  },
  medium_term: {
    meanAge: {
      years: 5,
      months: 2,
    },
    timeRange: "medium_term" as const,
    albumsAnalyzed: 22,
    totalTracks: 50,
  },
  long_term: {
    meanAge: {
      years: 7,
      months: 11,
    },
    timeRange: "long_term" as const,
    albumsAnalyzed: 28,
    totalTracks: 50,
  },
};

/**
 * Мок данные для средней продолжительности треков
 */
export const mockMeanTrackDurationResponse = {
  short_term: {
    meanDuration: {
      milliseconds: 198420,
      seconds: 198,
      formatted: "3:18",
    },
    timeRange: "short_term" as const,
    tracksAnalyzed: 50,
    totalTracks: 50,
  },
  medium_term: {
    meanDuration: {
      milliseconds: 205680,
      seconds: 206,
      formatted: "3:26",
    },
    timeRange: "medium_term" as const,
    tracksAnalyzed: 50,
    totalTracks: 50,
  },
  long_term: {
    meanDuration: {
      milliseconds: 213940,
      seconds: 214,
      formatted: "3:34",
    },
    timeRange: "long_term" as const,
    tracksAnalyzed: 50,
    totalTracks: 50,
  },
};

/**
 * Мок данные для топ жанров
 */
export const mockTopGenresResponse = {
  short_term: {
    genres: [
      { genre: "pop", percent: 28.5 },
      { genre: "dance pop", percent: 22.1 },
      { genre: "uk pop", percent: 18.7 },
      { genre: "electropop", percent: 15.3 },
      { genre: "canadian pop", percent: 12.8 },
      { genre: "classic rock", percent: 8.9 },
      { genre: "rock", percent: 7.2 },
      { genre: "indie pop", percent: 6.4 },
      { genre: "pop rock", percent: 5.8 },
      { genre: "glam rock", percent: 4.3 },
    ],
    timeRange: "short_term" as const,
    totalArtists: 10,
    totalGenres: 10,
  },
  medium_term: {
    genres: [
      { genre: "pop", percent: 32.4 },
      { genre: "dance pop", percent: 26.8 },
      { genre: "uk pop", percent: 21.5 },
      { genre: "electropop", percent: 18.9 },
      { genre: "canadian pop", percent: 16.2 },
      { genre: "classic rock", percent: 12.7 },
      { genre: "rock", percent: 10.3 },
      { genre: "indie pop", percent: 8.6 },
      { genre: "pop rock", percent: 7.9 },
      { genre: "glam rock", percent: 6.1 },
    ],
    timeRange: "medium_term" as const,
    totalArtists: 10,
    totalGenres: 10,
  },
  long_term: {
    genres: [
      { genre: "pop", percent: 35.2 },
      { genre: "dance pop", percent: 29.7 },
      { genre: "uk pop", percent: 24.3 },
      { genre: "electropop", percent: 20.1 },
      { genre: "canadian pop", percent: 17.8 },
      { genre: "classic rock", percent: 14.2 },
      { genre: "rock", percent: 11.9 },
      { genre: "indie pop", percent: 9.4 },
      { genre: "pop rock", percent: 8.7 },
      { genre: "glam rock", percent: 7.3 },
    ],
    timeRange: "long_term" as const,
    totalArtists: 10,
    totalGenres: 10,
  },
};

/**
 * Мок данные для временной шкалы топ жанров
 */
export const mockTopGenresTimelineResponse = {
  timeline: [
    {
      genre: "pop",
      percentages: [35.2, 32.4, 28.5] as [number, number, number], // [long_term, medium_term, short_term]
    },
    {
      genre: "dance pop",
      percentages: [29.7, 26.8, 22.1] as [number, number, number],
    },
    {
      genre: "uk pop",
      percentages: [24.3, 21.5, 18.7] as [number, number, number],
    },
  ],
  periods: ["long_term", "medium_term", "short_term"] as [
    "long_term",
    "medium_term",
    "short_term"
  ],
  totalArtistsAnalyzed: {
    long_term: 10,
    medium_term: 10,
    short_term: 10,
  },
  baselineGenres: 3,
};

/**
 * Мок данные для информации об исполнителях
 */
export const mockArtistsInfo: Record<string, any> = {
  mock_artist_1: {
    id: "mock_artist_1",
    name: "The Weeknd",
    genres: ["canadian pop", "pop"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
    },
    followers: {
      href: null,
      total: 89000000,
    },
    popularity: 95,
    type: "artist",
    uri: "spotify:artist:1Xyo4u8uXC1ZmMpatF05PJ",
    href: "https://api.spotify.com/v1/artists/1Xyo4u8uXC1ZmMpatF05PJ",
  },
  mock_artist_2: {
    id: "mock_artist_2",
    name: "Ed Sheeran",
    genres: ["pop", "uk pop"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5eb8be95a7f7b9a0e7e8b9b8b8b",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
    },
    followers: {
      href: null,
      total: 85000000,
    },
    popularity: 92,
    type: "artist",
    uri: "spotify:artist:6eUKZXaKkcviH0Ku9w2n3V",
    href: "https://api.spotify.com/v1/artists/6eUKZXaKkcviH0Ku9w2n3V",
  },
  mock_artist_3: {
    id: "mock_artist_3",
    name: "Queen",
    genres: ["classic rock", "glam rock", "rock"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5ebe4cea917b68726aadb4854b8",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d",
    },
    followers: {
      href: null,
      total: 45000000,
    },
    popularity: 88,
    type: "artist",
    uri: "spotify:artist:1dfeR4HaWDbWqFHLkxsg1d",
    href: "https://api.spotify.com/v1/artists/1dfeR4HaWDbWqFHLkxsg1d",
  },
  mock_artist_4: {
    id: "mock_artist_4",
    name: "Billie Eilish",
    genres: ["electropop", "pop"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5eb71b8ad53b8a462aa9a777c67",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd8DAH",
    },
    followers: {
      href: null,
      total: 75000000,
    },
    popularity: 91,
    type: "artist",
    uri: "spotify:artist:6qqNVTkY8uBg9cP3Jd8DAH",
    href: "https://api.spotify.com/v1/artists/6qqNVTkY8uBg9cP3Jd8DAH",
  },
  mock_artist_5: {
    id: "mock_artist_5",
    name: "Dua Lipa",
    genres: ["dance pop", "pop", "uk pop"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5eb6b7bbafe30bbe30e3cf15ca4",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
    },
    followers: {
      href: null,
      total: 65000000,
    },
    popularity: 89,
    type: "artist",
    uri: "spotify:artist:6M2wZ9GZgrQXHCFfjv46we",
    href: "https://api.spotify.com/v1/artists/6M2wZ9GZgrQXHCFfjv46we",
  },
  mock_artist_6: {
    id: "mock_artist_6",
    name: "Harry Styles",
    genres: ["pop", "uk pop"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5eb26e8c7b3c3b3c3b3c3b3c3b3",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
    },
    followers: {
      href: null,
      total: 55000000,
    },
    popularity: 86,
    type: "artist",
    uri: "spotify:artist:6KImCVD70vtIoJWnq6nGn3",
    href: "https://api.spotify.com/v1/artists/6KImCVD70vtIoJWnq6nGn3",
  },
  mock_artist_7: {
    id: "mock_artist_7",
    name: "Olivia Rodrigo",
    genres: ["pop", "pop rock"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5eb3ccccb7ce2325190b5a10c73",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/1McMsnEElThX1knmY4oliG",
    },
    followers: {
      href: null,
      total: 42000000,
    },
    popularity: 88,
    type: "artist",
    uri: "spotify:artist:1McMsnEElThX1knmY4oliG",
    href: "https://api.spotify.com/v1/artists/1McMsnEElThX1knmY4oliG",
  },
  mock_artist_8: {
    id: "mock_artist_8",
    name: "The Kid LAROI",
    genres: ["australian hip hop", "pop rap"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5ebf8e7c4a8c4a8c4a8c4a8c4a8",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/2tIP7SsRs7vjIcLrU85W8J",
    },
    followers: {
      href: null,
      total: 15000000,
    },
    popularity: 85,
    type: "artist",
    uri: "spotify:artist:2tIP7SsRs7vjIcLrU85W8J",
    href: "https://api.spotify.com/v1/artists/2tIP7SsRs7vjIcLrU85W8J",
  },
  mock_artist_9: {
    id: "mock_artist_9",
    name: "Justin Bieber",
    genres: ["canadian pop", "pop"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a47ea40",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
    },
    followers: {
      href: null,
      total: 75000000,
    },
    popularity: 90,
    type: "artist",
    uri: "spotify:artist:1uNFoZAHBGtllmzznpCI3s",
    href: "https://api.spotify.com/v1/artists/1uNFoZAHBGtllmzznpCI3s",
  },
  mock_artist_10: {
    id: "mock_artist_10",
    name: "Glass Animals",
    genres: ["indie pop", "indietronica"],
    images: [
      {
        url: "https://i.scdn.co/image/ab6761610000e5eb5b6a5b6a5b6a5b6a5b6a5b6a",
        height: 640,
        width: 640,
      },
    ],
    external_urls: {
      spotify: "https://open.spotify.com/artist/4yvcSjfu4PC0CYQyLy4wSq",
    },
    followers: {
      href: null,
      total: 18000000,
    },
    popularity: 81,
    type: "artist",
    uri: "spotify:artist:4yvcSjfu4PC0CYQyLy4wSq",
    href: "https://api.spotify.com/v1/artists/4yvcSjfu4PC0CYQyLy4wSq",
  },
};

/**
 * Мок данные для топ треков по исполнителям
 */
export const mockTopTracksByArtist: Record<string, any> = {
  mock_artist_1: {
    short_term: {
      tracks: [
        {
          id: "mock_track_1",
          name: "Blinding Lights",
          artists: [{ id: "mock_artist_1", name: "The Weeknd" }],
          album: {
            id: "mock_album_1",
            name: "After Hours",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273c5649add07ed3720be9d5526",
          },
          duration_ms: 200040,
          popularity: 88,
          external_urls: {
            spotify: "https://open.spotify.com/track/0VjIjW4GlUK7nI2q7v6ad1",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/9c0d7066c8e18ae8b72e26ee6f4a9e09f71afed7",
        },
        {
          id: "mock_track_weeknd_2",
          name: "Save Your Tears",
          artists: [{ id: "mock_artist_1", name: "The Weeknd" }],
          album: {
            id: "mock_album_1",
            name: "After Hours",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273c5649add07ed3720be9d5526",
          },
          duration_ms: 215520,
          popularity: 85,
          external_urls: {
            spotify: "https://open.spotify.com/track/5QO79kh1waicV47BqGRL3g",
          },
          preview_url: "https://p.scdn.co/mp3-preview/weeknd2",
        },
        {
          id: "mock_track_weeknd_3",
          name: "Can't Feel My Face",
          artists: [{ id: "mock_artist_1", name: "The Weeknd" }],
          album: {
            id: "mock_album_weeknd_3",
            name: "Beauty Behind the Madness",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273beauty",
          },
          duration_ms: 213360,
          popularity: 83,
          external_urls: {
            spotify: "https://open.spotify.com/track/2dHHgzDwk4BJdRwy9uXhTO",
          },
          preview_url: "https://p.scdn.co/mp3-preview/weeknd3",
        },
      ],
      total: 3,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_1",
          name: "Blinding Lights",
          artists: [{ id: "mock_artist_1", name: "The Weeknd" }],
          album: {
            id: "mock_album_1",
            name: "After Hours",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273c5649add07ed3720be9d5526",
          },
          duration_ms: 200040,
          popularity: 88,
          external_urls: {
            spotify: "https://open.spotify.com/track/0VjIjW4GlUK7nI2q7v6ad1",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/9c0d7066c8e18ae8b72e26ee6f4a9e09f71afed7",
        },
        {
          id: "mock_track_weeknd_4",
          name: "The Hills",
          artists: [{ id: "mock_artist_1", name: "The Weeknd" }],
          album: {
            id: "mock_album_weeknd_3",
            name: "Beauty Behind the Madness",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273beauty",
          },
          duration_ms: 242253,
          popularity: 82,
          external_urls: {
            spotify: "https://open.spotify.com/track/7fBv7CLKzipRk6EC6TWHOB",
          },
          preview_url: "https://p.scdn.co/mp3-preview/weeknd4",
        },
      ],
      total: 2,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_1",
          name: "Blinding Lights",
          artists: [{ id: "mock_artist_1", name: "The Weeknd" }],
          album: {
            id: "mock_album_1",
            name: "After Hours",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273c5649add07ed3720be9d5526",
          },
          duration_ms: 200040,
          popularity: 88,
          external_urls: {
            spotify: "https://open.spotify.com/track/0VjIjW4GlUK7nI2q7v6ad1",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/9c0d7066c8e18ae8b72e26ee6f4a9e09f71afed7",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
  mock_artist_2: {
    short_term: {
      tracks: [
        {
          id: "mock_track_2",
          name: "Shape of You",
          artists: [{ id: "mock_artist_2", name: "Ed Sheeran" }],
          album: {
            id: "mock_album_2",
            name: "÷ (Divide)",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
          },
          duration_ms: 233712,
          popularity: 85,
          external_urls: {
            spotify: "https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/ed5a443bc86176135ebca8a114f66f4d814d4c0c",
        },
        {
          id: "mock_track_ed_2",
          name: "Perfect",
          artists: [{ id: "mock_artist_2", name: "Ed Sheeran" }],
          album: {
            id: "mock_album_2",
            name: "÷ (Divide)",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
          },
          duration_ms: 263400,
          popularity: 89,
          external_urls: {
            spotify: "https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v",
          },
          preview_url: "https://p.scdn.co/mp3-preview/ed2",
        },
        {
          id: "mock_track_ed_3",
          name: "Thinking Out Loud",
          artists: [{ id: "mock_artist_2", name: "Ed Sheeran" }],
          album: {
            id: "mock_album_ed_3",
            name: "x (Multiply)",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273multiply",
          },
          duration_ms: 281560,
          popularity: 84,
          external_urls: {
            spotify: "https://open.spotify.com/track/7BXC3Qlev6O9HRd8DFHacl",
          },
          preview_url: "https://p.scdn.co/mp3-preview/ed3",
        },
        {
          id: "mock_track_ed_4",
          name: "Bad Habits",
          artists: [{ id: "mock_artist_2", name: "Ed Sheeran" }],
          album: {
            id: "mock_album_ed_4",
            name: "= (Equals)",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273equals",
          },
          duration_ms: 230747,
          popularity: 87,
          external_urls: {
            spotify: "https://open.spotify.com/track/6YaEANFCOcK7Z3BMXMFYjW",
          },
          preview_url: "https://p.scdn.co/mp3-preview/ed4",
        },
      ],
      total: 4,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_2",
          name: "Shape of You",
          artists: [{ id: "mock_artist_2", name: "Ed Sheeran" }],
          album: {
            id: "mock_album_2",
            name: "÷ (Divide)",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
          },
          duration_ms: 233712,
          popularity: 85,
          external_urls: {
            spotify: "https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/ed5a443bc86176135ebca8a114f66f4d814d4c0c",
        },
        {
          id: "mock_track_ed_2",
          name: "Perfect",
          artists: [{ id: "mock_artist_2", name: "Ed Sheeran" }],
          album: {
            id: "mock_album_2",
            name: "÷ (Divide)",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
          },
          duration_ms: 263400,
          popularity: 89,
          external_urls: {
            spotify: "https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v",
          },
          preview_url: "https://p.scdn.co/mp3-preview/ed2",
        },
      ],
      total: 2,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_2",
          name: "Shape of You",
          artists: [{ id: "mock_artist_2", name: "Ed Sheeran" }],
          album: {
            id: "mock_album_2",
            name: "÷ (Divide)",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
          },
          duration_ms: 233712,
          popularity: 85,
          external_urls: {
            spotify: "https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/ed5a443bc86176135ebca8a114f66f4d814d4c0c",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
  mock_artist_3: {
    short_term: {
      tracks: [
        {
          id: "mock_track_3",
          name: "Bohemian Rhapsody",
          artists: [{ id: "mock_artist_3", name: "Queen" }],
          album: {
            id: "mock_album_3",
            name: "A Night at the Opera",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a",
          },
          duration_ms: 354947,
          popularity: 90,
          external_urls: {
            spotify: "https://open.spotify.com/track/4u7EnebtmKWzUH433cf5Qv",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/c7a7b6b7e4c7b7c7b7c7b7c7b7c7b7c7b7c7b7c7",
        },
        {
          id: "mock_track_queen_2",
          name: "We Will Rock You",
          artists: [{ id: "mock_artist_3", name: "Queen" }],
          album: {
            id: "mock_album_queen_2",
            name: "News of the World",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273news",
          },
          duration_ms: 122066,
          popularity: 88,
          external_urls: {
            spotify: "https://open.spotify.com/track/4pbJqGIASGPr0ZpGpnWkDn",
          },
          preview_url: "https://p.scdn.co/mp3-preview/queen2",
        },
        {
          id: "mock_track_queen_3",
          name: "We Are the Champions",
          artists: [{ id: "mock_artist_3", name: "Queen" }],
          album: {
            id: "mock_album_queen_2",
            name: "News of the World",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273news",
          },
          duration_ms: 179066,
          popularity: 86,
          external_urls: {
            spotify: "https://open.spotify.com/track/7ccI9cStQbQdystvc6TvxD",
          },
          preview_url: "https://p.scdn.co/mp3-preview/queen3",
        },
        {
          id: "mock_track_queen_4",
          name: "Don't Stop Me Now",
          artists: [{ id: "mock_artist_3", name: "Queen" }],
          album: {
            id: "mock_album_queen_4",
            name: "Jazz",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273jazz",
          },
          duration_ms: 208626,
          popularity: 84,
          external_urls: {
            spotify: "https://open.spotify.com/track/5T8EDUDqKcs6OSOwEsfqG7",
          },
          preview_url: "https://p.scdn.co/mp3-preview/queen4",
        },
        {
          id: "mock_track_queen_5",
          name: "Another One Bites the Dust",
          artists: [{ id: "mock_artist_3", name: "Queen" }],
          album: {
            id: "mock_album_queen_5",
            name: "The Game",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273game",
          },
          duration_ms: 215560,
          popularity: 82,
          external_urls: {
            spotify: "https://open.spotify.com/track/0CMsjYDEnNpUpg6mU3cAuD",
          },
          preview_url: "https://p.scdn.co/mp3-preview/queen5",
        },
      ],
      total: 5,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_3",
          name: "Bohemian Rhapsody",
          artists: [{ id: "mock_artist_3", name: "Queen" }],
          album: {
            id: "mock_album_3",
            name: "A Night at the Opera",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a",
          },
          duration_ms: 354947,
          popularity: 90,
          external_urls: {
            spotify: "https://open.spotify.com/track/4u7EnebtmKWzUH433cf5Qv",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/c7a7b6b7e4c7b7c7b7c7b7c7b7c7b7c7b7c7b7c7",
        },
        {
          id: "mock_track_queen_2",
          name: "We Will Rock You",
          artists: [{ id: "mock_artist_3", name: "Queen" }],
          album: {
            id: "mock_album_queen_2",
            name: "News of the World",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273news",
          },
          duration_ms: 122066,
          popularity: 88,
          external_urls: {
            spotify: "https://open.spotify.com/track/4pbJqGIASGPr0ZpGpnWkDn",
          },
          preview_url: "https://p.scdn.co/mp3-preview/queen2",
        },
        {
          id: "mock_track_queen_3",
          name: "We Are the Champions",
          artists: [{ id: "mock_artist_3", name: "Queen" }],
          album: {
            id: "mock_album_queen_2",
            name: "News of the World",
            imageUrl: "https://i.scdn.co/image/ab67616d0000b273news",
          },
          duration_ms: 179066,
          popularity: 86,
          external_urls: {
            spotify: "https://open.spotify.com/track/7ccI9cStQbQdystvc6TvxD",
          },
          preview_url: "https://p.scdn.co/mp3-preview/queen3",
        },
      ],
      total: 3,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_3",
          name: "Bohemian Rhapsody",
          artists: [{ id: "mock_artist_3", name: "Queen" }],
          album: {
            id: "mock_album_3",
            name: "A Night at the Opera",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a",
          },
          duration_ms: 354947,
          popularity: 90,
          external_urls: {
            spotify: "https://open.spotify.com/track/4u7EnebtmKWzUH433cf5Qv",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/c7a7b6b7e4c7b7c7b7c7b7c7b7c7b7c7b7c7b7c7",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
  // Добавлю остальных исполнителей в сокращенном виде для экономии места
  mock_artist_4: {
    short_term: {
      tracks: [
        {
          id: "mock_track_4",
          name: "Bad Guy",
          artists: [{ id: "mock_artist_4", name: "Billie Eilish" }],
          album: {
            id: "mock_album_4",
            name: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273a9f6c04ba168640b48aa5795",
          },
          duration_ms: 194088,
          popularity: 87,
          external_urls: {
            spotify: "https://open.spotify.com/track/2Fxmhks0bxGSBdJ92vM42m",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/2f5b7e7b7c7b7c7b7c7b7c7b7c7b7c7b7c7b7c7b",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_4",
          name: "Bad Guy",
          artists: [{ id: "mock_artist_4", name: "Billie Eilish" }],
          album: {
            id: "mock_album_4",
            name: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273a9f6c04ba168640b48aa5795",
          },
          duration_ms: 194088,
          popularity: 87,
          external_urls: {
            spotify: "https://open.spotify.com/track/2Fxmhks0bxGSBdJ92vM42m",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/2f5b7e7b7c7b7c7b7c7b7c7b7c7b7c7b7c7b7c7b",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_4",
          name: "Bad Guy",
          artists: [{ id: "mock_artist_4", name: "Billie Eilish" }],
          album: {
            id: "mock_album_4",
            name: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273a9f6c04ba168640b48aa5795",
          },
          duration_ms: 194088,
          popularity: 87,
          external_urls: {
            spotify: "https://open.spotify.com/track/2Fxmhks0bxGSBdJ92vM42m",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/2f5b7e7b7c7b7c7b7c7b7c7b7c7b7c7b7c7b7c7b",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
  mock_artist_5: {
    short_term: {
      tracks: [
        {
          id: "mock_track_5",
          name: "Levitating",
          artists: [{ id: "mock_artist_5", name: "Dua Lipa" }],
          album: {
            id: "mock_album_5",
            name: "Future Nostalgia",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24b7756c8a7cd4",
          },
          duration_ms: 203064,
          popularity: 84,
          external_urls: {
            spotify: "https://open.spotify.com/track/463CkQjx2Zk1yXoBuierM9",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/3f6b8e8c8d8c8d8c8d8c8d8c8d8c8d8c8d8c8d8c",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_5",
          name: "Levitating",
          artists: [{ id: "mock_artist_5", name: "Dua Lipa" }],
          album: {
            id: "mock_album_5",
            name: "Future Nostalgia",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24b7756c8a7cd4",
          },
          duration_ms: 203064,
          popularity: 84,
          external_urls: {
            spotify: "https://open.spotify.com/track/463CkQjx2Zk1yXoBuierM9",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/3f6b8e8c8d8c8d8c8d8c8d8c8d8c8d8c8d8c8d8c",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_5",
          name: "Levitating",
          artists: [{ id: "mock_artist_5", name: "Dua Lipa" }],
          album: {
            id: "mock_album_5",
            name: "Future Nostalgia",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24b7756c8a7cd4",
          },
          duration_ms: 203064,
          popularity: 84,
          external_urls: {
            spotify: "https://open.spotify.com/track/463CkQjx2Zk1yXoBuierM9",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/3f6b8e8c8d8c8d8c8d8c8d8c8d8c8d8c8d8c8d8c",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
  mock_artist_6: {
    short_term: {
      tracks: [
        {
          id: "mock_track_6",
          name: "Watermelon Sugar",
          artists: [{ id: "mock_artist_6", name: "Harry Styles" }],
          album: {
            id: "mock_album_6",
            name: "Fine Line",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273f7db43292a6a99b21b51d5b4",
          },
          duration_ms: 174000,
          popularity: 82,
          external_urls: {
            spotify: "https://open.spotify.com/track/6UelLqGlWMcVH1E5c4H7lY",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/4g7c9d9e9f9e9f9e9f9e9f9e9f9e9f9e9f9e9f9e",
        },
        {
          id: "mock_track_7",
          name: "As It Was",
          artists: [{ id: "mock_artist_6", name: "Harry Styles" }],
          album: {
            id: "mock_album_7",
            name: "Harry's House",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
          },
          duration_ms: 167000,
          popularity: 95,
          external_urls: {
            spotify: "https://open.spotify.com/track/4Dvkj6JhhA12EX05fT7y2e",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/5h8d0e0f0g0f0g0f0g0f0g0f0g0f0g0f0g0f0g0f",
        },
      ],
      total: 2,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_7",
          name: "As It Was",
          artists: [{ id: "mock_artist_6", name: "Harry Styles" }],
          album: {
            id: "mock_album_7",
            name: "Harry's House",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
          },
          duration_ms: 167000,
          popularity: 95,
          external_urls: {
            spotify: "https://open.spotify.com/track/4Dvkj6JhhA12EX05fT7y2e",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/5h8d0e0f0g0f0g0f0g0f0g0f0g0f0g0f0g0f0g0f",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_6",
          name: "Watermelon Sugar",
          artists: [{ id: "mock_artist_6", name: "Harry Styles" }],
          album: {
            id: "mock_album_6",
            name: "Fine Line",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273f7db43292a6a99b21b51d5b4",
          },
          duration_ms: 174000,
          popularity: 82,
          external_urls: {
            spotify: "https://open.spotify.com/track/6UelLqGlWMcVH1E5c4H7lY",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/4g7c9d9e9f9e9f9e9f9e9f9e9f9e9f9e9f9e9f9e",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
  mock_artist_7: {
    short_term: {
      tracks: [
        {
          id: "mock_track_8",
          name: "Good 4 U",
          artists: [{ id: "mock_artist_7", name: "Olivia Rodrigo" }],
          album: {
            id: "mock_album_8",
            name: "SOUR",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a",
          },
          duration_ms: 178147,
          popularity: 83,
          external_urls: {
            spotify: "https://open.spotify.com/track/4ZtFanR9U6ndgddUvNcjcG",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/6i9e1f1g1h1g1h1g1h1g1h1g1h1g1h1g1h1g1h1g",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_8",
          name: "Good 4 U",
          artists: [{ id: "mock_artist_7", name: "Olivia Rodrigo" }],
          album: {
            id: "mock_album_8",
            name: "SOUR",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a",
          },
          duration_ms: 178147,
          popularity: 83,
          external_urls: {
            spotify: "https://open.spotify.com/track/4ZtFanR9U6ndgddUvNcjcG",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/6i9e1f1g1h1g1h1g1h1g1h1g1h1g1h1g1h1g1h1g",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_8",
          name: "Good 4 U",
          artists: [{ id: "mock_artist_7", name: "Olivia Rodrigo" }],
          album: {
            id: "mock_album_8",
            name: "SOUR",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a",
          },
          duration_ms: 178147,
          popularity: 83,
          external_urls: {
            spotify: "https://open.spotify.com/track/4ZtFanR9U6ndgddUvNcjcG",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/6i9e1f1g1h1g1h1g1h1g1h1g1h1g1h1g1h1g1h1g",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
  mock_artist_8: {
    short_term: {
      tracks: [
        {
          id: "mock_track_9",
          name: "Stay",
          artists: [
            { id: "mock_artist_8", name: "The Kid LAROI" },
            { id: "mock_artist_9", name: "Justin Bieber" },
          ],
          album: {
            id: "mock_album_9",
            name: "Stay",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273d13e3e0a2b6a2b6a2b6a2b6a",
          },
          duration_ms: 141806,
          popularity: 89,
          external_urls: {
            spotify: "https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/7j0f2g2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_9",
          name: "Stay",
          artists: [
            { id: "mock_artist_8", name: "The Kid LAROI" },
            { id: "mock_artist_9", name: "Justin Bieber" },
          ],
          album: {
            id: "mock_album_9",
            name: "Stay",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273d13e3e0a2b6a2b6a2b6a2b6a",
          },
          duration_ms: 141806,
          popularity: 89,
          external_urls: {
            spotify: "https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/7j0f2g2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_9",
          name: "Stay",
          artists: [
            { id: "mock_artist_8", name: "The Kid LAROI" },
            { id: "mock_artist_9", name: "Justin Bieber" },
          ],
          album: {
            id: "mock_album_9",
            name: "Stay",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273d13e3e0a2b6a2b6a2b6a2b6a",
          },
          duration_ms: 141806,
          popularity: 89,
          external_urls: {
            spotify: "https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/7j0f2g2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
  mock_artist_9: {
    short_term: {
      tracks: [
        {
          id: "mock_track_9",
          name: "Stay",
          artists: [
            { id: "mock_artist_8", name: "The Kid LAROI" },
            { id: "mock_artist_9", name: "Justin Bieber" },
          ],
          album: {
            id: "mock_album_9",
            name: "Stay",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273d13e3e0a2b6a2b6a2b6a2b6a",
          },
          duration_ms: 141806,
          popularity: 89,
          external_urls: {
            spotify: "https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/7j0f2g2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_9",
          name: "Stay",
          artists: [
            { id: "mock_artist_8", name: "The Kid LAROI" },
            { id: "mock_artist_9", name: "Justin Bieber" },
          ],
          album: {
            id: "mock_album_9",
            name: "Stay",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273d13e3e0a2b6a2b6a2b6a2b6a",
          },
          duration_ms: 141806,
          popularity: 89,
          external_urls: {
            spotify: "https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/7j0f2g2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_9",
          name: "Stay",
          artists: [
            { id: "mock_artist_8", name: "The Kid LAROI" },
            { id: "mock_artist_9", name: "Justin Bieber" },
          ],
          album: {
            id: "mock_album_9",
            name: "Stay",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273d13e3e0a2b6a2b6a2b6a2b6a",
          },
          duration_ms: 141806,
          popularity: 89,
          external_urls: {
            spotify: "https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/7j0f2g2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h2i2h",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
  mock_artist_10: {
    short_term: {
      tracks: [
        {
          id: "mock_track_10",
          name: "Heat Waves",
          artists: [{ id: "mock_artist_10", name: "Glass Animals" }],
          album: {
            id: "mock_album_10",
            name: "Dreamland",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273e3e3e3e3e3e3e3e3e3e3e3e3",
          },
          duration_ms: 238805,
          popularity: 87,
          external_urls: {
            spotify: "https://open.spotify.com/track/02MWAaffLxlfxAUY7c5dvx",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/8k1g3h3i3j3i3j3i3j3i3j3i3j3i3j3i3j3i3j3i",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
    },
    medium_term: {
      tracks: [
        {
          id: "mock_track_10",
          name: "Heat Waves",
          artists: [{ id: "mock_artist_10", name: "Glass Animals" }],
          album: {
            id: "mock_album_10",
            name: "Dreamland",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273e3e3e3e3e3e3e3e3e3e3e3e3",
          },
          duration_ms: 238805,
          popularity: 87,
          external_urls: {
            spotify: "https://open.spotify.com/track/02MWAaffLxlfxAUY7c5dvx",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/8k1g3h3i3j3i3j3i3j3i3j3i3j3i3j3i3j3i3j3i",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
    },
    long_term: {
      tracks: [
        {
          id: "mock_track_10",
          name: "Heat Waves",
          artists: [{ id: "mock_artist_10", name: "Glass Animals" }],
          album: {
            id: "mock_album_10",
            name: "Dreamland",
            imageUrl:
              "https://i.scdn.co/image/ab67616d0000b273e3e3e3e3e3e3e3e3e3e3e3e3",
          },
          duration_ms: 238805,
          popularity: 87,
          external_urls: {
            spotify: "https://open.spotify.com/track/02MWAaffLxlfxAUY7c5dvx",
          },
          preview_url:
            "https://p.scdn.co/mp3-preview/8k1g3h3i3j3i3j3i3j3i3j3i3j3i3j3i3j3i3j3i",
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
    },
  },
};

/**
 * Мок данные для топ исполнителей по жанрам
 */
export const mockTopArtistsByGenre: Record<string, any> = {
  pop: {
    short_term: {
      artists: [
        {
          id: "mock_artist_1",
          name: "The Weeknd",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
          },
          followers: { total: 89000000 },
          popularity: 95,
        },
        {
          id: "mock_artist_2",
          name: "Ed Sheeran",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8be95a7f7b9a0e7e8b9b8b8b",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
          },
          followers: { total: 85000000 },
          popularity: 92,
        },
        {
          id: "mock_artist_4",
          name: "Billie Eilish",
          genres: ["electropop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb71b8ad53b8a462aa9a777c67",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd8DAH",
          },
          followers: { total: 75000000 },
          popularity: 91,
        },
        {
          id: "mock_artist_6",
          name: "Harry Styles",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb26e8c7b3c3b3c3b3c3b3c3b3",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
          },
          followers: { total: 55000000 },
          popularity: 86,
        },
      ],
      total: 4,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
      filter: { genre: "pop", totalProcessed: 10 },
    },
    medium_term: {
      artists: [
        {
          id: "mock_artist_1",
          name: "The Weeknd",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
          },
          followers: { total: 89000000 },
          popularity: 95,
        },
        {
          id: "mock_artist_2",
          name: "Ed Sheeran",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8be95a7f7b9a0e7e8b9b8b8b",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
          },
          followers: { total: 85000000 },
          popularity: 92,
        },
        {
          id: "mock_artist_9",
          name: "Justin Bieber",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a47ea40",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
          },
          followers: { total: 75000000 },
          popularity: 90,
        },
      ],
      total: 3,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
      filter: { genre: "pop", totalProcessed: 10 },
    },
    long_term: {
      artists: [
        {
          id: "mock_artist_1",
          name: "The Weeknd",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
          },
          followers: { total: 89000000 },
          popularity: 95,
        },
        {
          id: "mock_artist_2",
          name: "Ed Sheeran",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8be95a7f7b9a0e7e8b9b8b8b",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
          },
          followers: { total: 85000000 },
          popularity: 92,
        },
        {
          id: "mock_artist_7",
          name: "Olivia Rodrigo",
          genres: ["pop", "pop rock"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb3ccccb7ce2325190b5a10c73",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1McMsnEElThX1knmY4oliG",
          },
          followers: { total: 42000000 },
          popularity: 88,
        },
        {
          id: "mock_artist_9",
          name: "Justin Bieber",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a47ea40",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
          },
          followers: { total: 75000000 },
          popularity: 90,
        },
      ],
      total: 4,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
      filter: { genre: "pop", totalProcessed: 10 },
    },
  },
  "dance pop": {
    short_term: {
      artists: [
        {
          id: "mock_artist_5",
          name: "Dua Lipa",
          genres: ["dance pop", "pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb6b7bbafe30bbe30e3cf15ca4",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
          },
          followers: { total: 65000000 },
          popularity: 89,
        },
        {
          id: "mock_artist_1",
          name: "The Weeknd",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
          },
          followers: { total: 89000000 },
          popularity: 95,
        },
        {
          id: "mock_artist_4",
          name: "Billie Eilish",
          genres: ["electropop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb71b8ad53b8a462aa9a777c67",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd8DAH",
          },
          followers: { total: 75000000 },
          popularity: 91,
        },
      ],
      total: 3,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
      filter: { genre: "dance pop", totalProcessed: 10 },
    },
    medium_term: {
      artists: [
        {
          id: "mock_artist_5",
          name: "Dua Lipa",
          genres: ["dance pop", "pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb6b7bbafe30bbe30e3cf15ca4",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
          },
          followers: { total: 65000000 },
          popularity: 89,
        },
        {
          id: "mock_artist_1",
          name: "The Weeknd",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
          },
          followers: { total: 89000000 },
          popularity: 95,
        },
      ],
      total: 2,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
      filter: { genre: "dance pop", totalProcessed: 10 },
    },
    long_term: {
      artists: [
        {
          id: "mock_artist_5",
          name: "Dua Lipa",
          genres: ["dance pop", "pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb6b7bbafe30bbe30e3cf15ca4",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
          },
          followers: { total: 65000000 },
          popularity: 89,
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
      filter: { genre: "dance pop", totalProcessed: 10 },
    },
  },
  "uk pop": {
    short_term: {
      artists: [
        {
          id: "mock_artist_2",
          name: "Ed Sheeran",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8be95a7f7b9a0e7e8b9b8b8b",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
          },
          followers: { total: 85000000 },
          popularity: 92,
        },
        {
          id: "mock_artist_5",
          name: "Dua Lipa",
          genres: ["dance pop", "pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb6b7bbafe30bbe30e3cf15ca4",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
          },
          followers: { total: 65000000 },
          popularity: 89,
        },
        {
          id: "mock_artist_6",
          name: "Harry Styles",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb26e8c7b3c3b3c3b3c3b3c3b3",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
          },
          followers: { total: 55000000 },
          popularity: 86,
        },
      ],
      total: 3,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
      filter: { genre: "uk pop", totalProcessed: 10 },
    },
    medium_term: {
      artists: [
        {
          id: "mock_artist_2",
          name: "Ed Sheeran",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8be95a7f7b9a0e7e8b9b8b8b",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
          },
          followers: { total: 85000000 },
          popularity: 92,
        },
        {
          id: "mock_artist_6",
          name: "Harry Styles",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb26e8c7b3c3b3c3b3c3b3c3b3",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
          },
          followers: { total: 55000000 },
          popularity: 86,
        },
      ],
      total: 2,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
      filter: { genre: "uk pop", totalProcessed: 10 },
    },
    long_term: {
      artists: [
        {
          id: "mock_artist_2",
          name: "Ed Sheeran",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8be95a7f7b9a0e7e8b9b8b8b",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6eUKZXaKkcviH0Ku9w2n3V",
          },
          followers: { total: 85000000 },
          popularity: 92,
        },
        {
          id: "mock_artist_5",
          name: "Dua Lipa",
          genres: ["dance pop", "pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb6b7bbafe30bbe30e3cf15ca4",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
          },
          followers: { total: 65000000 },
          popularity: 89,
        },
        {
          id: "mock_artist_6",
          name: "Harry Styles",
          genres: ["pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb26e8c7b3c3b3c3b3c3b3c3b3",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6KImCVD70vtIoJWnq6nGn3",
          },
          followers: { total: 55000000 },
          popularity: 86,
        },
      ],
      total: 3,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
      filter: { genre: "uk pop", totalProcessed: 10 },
    },
  },
  electropop: {
    short_term: {
      artists: [
        {
          id: "mock_artist_4",
          name: "Billie Eilish",
          genres: ["electropop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb71b8ad53b8a462aa9a777c67",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd8DAH",
          },
          followers: { total: 75000000 },
          popularity: 91,
        },
        {
          id: "mock_artist_5",
          name: "Dua Lipa",
          genres: ["dance pop", "pop", "uk pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb6b7bbafe30bbe30e3cf15ca4",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6M2wZ9GZgrQXHCFfjv46we",
          },
          followers: { total: 65000000 },
          popularity: 89,
        },
      ],
      total: 2,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
      filter: { genre: "electropop", totalProcessed: 10 },
    },
    medium_term: {
      artists: [
        {
          id: "mock_artist_4",
          name: "Billie Eilish",
          genres: ["electropop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb71b8ad53b8a462aa9a777c67",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd8DAH",
          },
          followers: { total: 75000000 },
          popularity: 91,
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
      filter: { genre: "electropop", totalProcessed: 10 },
    },
    long_term: {
      artists: [
        {
          id: "mock_artist_4",
          name: "Billie Eilish",
          genres: ["electropop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb71b8ad53b8a462aa9a777c67",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/6qqNVTkY8uBg9cP3Jd8DAH",
          },
          followers: { total: 75000000 },
          popularity: 91,
        },
      ],
      total: 1,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
      filter: { genre: "electropop", totalProcessed: 10 },
    },
  },
  "canadian pop": {
    short_term: {
      artists: [
        {
          id: "mock_artist_1",
          name: "The Weeknd",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
          },
          followers: { total: 89000000 },
          popularity: 95,
        },
        {
          id: "mock_artist_9",
          name: "Justin Bieber",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a47ea40",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
          },
          followers: { total: 75000000 },
          popularity: 90,
        },
      ],
      total: 2,
      limit: 10,
      offset: 0,
      timeRange: "short_term" as const,
      filter: { genre: "canadian pop", totalProcessed: 10 },
    },
    medium_term: {
      artists: [
        {
          id: "mock_artist_1",
          name: "The Weeknd",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
          },
          followers: { total: 89000000 },
          popularity: 95,
        },
        {
          id: "mock_artist_9",
          name: "Justin Bieber",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a47ea40",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
          },
          followers: { total: 75000000 },
          popularity: 90,
        },
      ],
      total: 2,
      limit: 10,
      offset: 0,
      timeRange: "medium_term" as const,
      filter: { genre: "canadian pop", totalProcessed: 10 },
    },
    long_term: {
      artists: [
        {
          id: "mock_artist_1",
          name: "The Weeknd",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb214f3cf1cbe7139c1e26ffbb",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1Xyo4u8uXC1ZmMpatF05PJ",
          },
          followers: { total: 89000000 },
          popularity: 95,
        },
        {
          id: "mock_artist_9",
          name: "Justin Bieber",
          genres: ["canadian pop", "pop"],
          images: [
            {
              url: "https://i.scdn.co/image/ab6761610000e5eb8ae7f2aaa9817a704a47ea40",
              height: 640,
              width: 640,
            },
          ],
          external_urls: {
            spotify: "https://open.spotify.com/artist/1uNFoZAHBGtllmzznpCI3s",
          },
          followers: { total: 75000000 },
          popularity: 90,
        },
      ],
      total: 2,
      limit: 10,
      offset: 0,
      timeRange: "long_term" as const,
      filter: { genre: "canadian pop", totalProcessed: 10 },
    },
  },
};

/**
 * Проверяет, является ли токен мок-токеном
 * @param accessToken - access token для проверки
 * @returns true если это мок токен
 */
export function isMockToken(accessToken: string): boolean {
  return accessToken === "mock1";
}
