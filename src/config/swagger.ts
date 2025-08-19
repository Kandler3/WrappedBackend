import swaggerJsdoc from "swagger-jsdoc";
import { config } from "./config";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Spotify Wrapped Backend API",
      version: "1.0.0",
      description: `
        BFF-бэкенд для Spotify Wrapped приложения
        
        ## Описание
        
        Этот API предоставляет функционал для:
        - Авторизации через Spotify OAuth 2.0
        - Получения топ-треков пользователя
        - Получения топ-исполнителей пользователя
        - Анализа музыкальных жанров с процентами
        - Детальной статистики музыкальных предпочтений
        
        ## Использование
        
        1. Начните с авторизации через \`/auth/login\`
        2. После успешной авторизации Spotify перенаправит на \`/auth/callback?code=...\`
        3. Бэкенд обменяет code на Spotify токены и вернет их в JSON
        4. Используйте Spotify access token в заголовке Authorization для запросов статистики
        
        ## Авторизация
        
        API использует Spotify токены для авторизации. Добавьте заголовок:
        \`\`\`
        Authorization: Bearer <spotify-access-token>
        \`\`\`
        
        ## Временные диапазоны
        
        - **short_term**: Последний месяц (~4 недели)
        - **medium_term**: Последние 6 месяцев 
        - **long_term**: Весь период (~1 год)
      `,
      contact: {
        name: "API Support",
        email: "support@example.com",
      },
      license: {
        name: "ISC",
      },
    },
    servers: [
      {
        url: `http://localhost:${config.server.port}`,
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          description: "Spotify access token для авторизации",
        },
      },
      schemas: {
        Error: {
          type: "object",
          required: ["success", "error"],
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            error: {
              type: "string",
              description: "Описание ошибки",
            },
            code: {
              type: "string",
              description: "Код ошибки для программной обработки",
              enum: [
                "TOKEN_EXPIRED",
                "SPOTIFY_API_ERROR",
                "MISSING_TOKEN",
                "MISSING_REFRESH_TOKEN",
                "SPOTIFY_REFRESH_ERROR",
                "AUTH_ERROR",
                "MISSING_CODE",
                "SPOTIFY_ERROR",
                "INTERNAL_ERROR",
              ],
            },
          },
        },
        Success: {
          type: "object",
          required: ["success"],
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
          },
        },
        SpotifyTokens: {
          type: "object",
          required: ["accessToken", "refreshToken", "expiresIn"],
          properties: {
            accessToken: {
              type: "string",
              description: "Spotify access token",
              example: "BQ...",
            },
            refreshToken: {
              type: "string",
              description: "Spotify refresh token",
              example: "AQ...",
            },
            expiresIn: {
              type: "number",
              description: "Время жизни access token в секундах",
              example: 3600,
            },
          },
        },
        Track: {
          type: "object",
          properties: {
            id: {
              type: "string",
              description: "Spotify ID трека",
              example: "4iV5W9uYEdYUVa79Axb7Rh",
            },
            name: {
              type: "string",
              description: "Название трека",
              example: "Bohemian Rhapsody",
            },
            artists: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                    example: "1dfeR4HaWDbWqFHLkxsg1d",
                  },
                  name: {
                    type: "string",
                    example: "Queen",
                  },
                },
              },
            },
            album: {
              type: "object",
              properties: {
                id: {
                  type: "string",
                  example: "6X9k3hgEYIFDNLXXiJ3XXX",
                },
                name: {
                  type: "string",
                  example: "A Night At The Opera",
                },
                imageUrl: {
                  type: "string",
                  format: "uri",
                  example: "https://i.scdn.co/image/ab67616d0000b273...",
                },
              },
            },
            duration_ms: {
              type: "number",
              description: "Длительность трека в миллисекундах",
              example: 355000,
            },
            popularity: {
              type: "number",
              description: "Популярность трека (0-100)",
              example: 85,
              minimum: 0,
              maximum: 100,
            },
            external_urls: {
              type: "object",
              properties: {
                spotify: {
                  type: "string",
                  format: "uri",
                  example:
                    "https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh",
                },
              },
            },
            preview_url: {
              type: "string",
              format: "uri",
              nullable: true,
              description: "URL для предпросмотра трека (30 секунд)",
              example: "https://p.scdn.co/mp3-preview/...",
            },
          },
        },
        Artist: {
          type: "object",
          properties: {
            id: {
              type: "string",
              description: "Spotify ID исполнителя",
              example: "1dfeR4HaWDbWqFHLkxsg1d",
            },
            name: {
              type: "string",
              description: "Имя исполнителя",
              example: "Queen",
            },
            genres: {
              type: "array",
              description: "Жанры исполнителя",
              items: {
                type: "string",
              },
              example: ["classic rock", "glam rock", "rock"],
            },
            images: {
              type: "array",
              description: "Изображения исполнителя",
              items: {
                type: "object",
                properties: {
                  url: {
                    type: "string",
                    format: "uri",
                    example: "https://i.scdn.co/image/ab6761610000e5eb...",
                  },
                  height: {
                    type: "number",
                    example: 640,
                  },
                  width: {
                    type: "number",
                    example: 640,
                  },
                },
              },
            },
            external_urls: {
              type: "object",
              properties: {
                spotify: {
                  type: "string",
                  format: "uri",
                  example:
                    "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d",
                },
              },
            },
            followers: {
              type: "object",
              properties: {
                total: {
                  type: "number",
                  description: "Количество подписчиков",
                  example: 47381234,
                },
              },
            },
            popularity: {
              type: "number",
              description: "Популярность исполнителя (0-100)",
              example: 85,
              minimum: 0,
              maximum: 100,
            },
          },
        },
        ArtistObject: {
          type: "object",
          description: "Полная информация об артисте из Spotify API",
          properties: {
            id: {
              type: "string",
              description: "Spotify ID исполнителя",
              example: "0TnOYISbd1XYRBk9myaseg",
            },
            name: {
              type: "string",
              description: "Имя исполнителя",
              example: "Pitbull",
            },
            genres: {
              type: "array",
              description: "Список жанров, связанных с исполнителем",
              items: {
                type: "string",
              },
              example: ["dance pop", "miami hip hop", "pop rap"],
            },
            images: {
              type: "array",
              description: "Изображения исполнителя разных размеров",
              items: {
                type: "object",
                properties: {
                  url: {
                    type: "string",
                    format: "uri",
                    description: "URL изображения",
                    example: "https://i.scdn.co/image/ab6761610000e5eb...",
                  },
                  height: {
                    type: "number",
                    description: "Высота изображения в пикселях",
                    example: 640,
                  },
                  width: {
                    type: "number",
                    description: "Ширина изображения в пикселях",
                    example: 640,
                  },
                },
              },
            },
            external_urls: {
              type: "object",
              description: "Внешние URL для артиста",
              properties: {
                spotify: {
                  type: "string",
                  format: "uri",
                  description: "Spotify URL артиста",
                  example:
                    "https://open.spotify.com/artist/0TnOYISbd1XYRBk9myaseg",
                },
              },
            },
            followers: {
              type: "object",
              description: "Информация о подписчиках",
              properties: {
                href: {
                  type: "string",
                  nullable: true,
                  description:
                    "URL для получения подробной информации о подписчиках (всегда null)",
                  example: null,
                },
                total: {
                  type: "number",
                  description: "Общее количество подписчиков",
                  example: 14123456,
                },
              },
            },
            popularity: {
              type: "number",
              description: "Популярность исполнителя от 0 до 100",
              example: 78,
              minimum: 0,
              maximum: 100,
            },
            type: {
              type: "string",
              description: "Тип объекта",
              enum: ["artist"],
              example: "artist",
            },
            uri: {
              type: "string",
              description: "Spotify URI для артиста",
              example: "spotify:artist:0TnOYISbd1XYRBk9myaseg",
            },
            href: {
              type: "string",
              format: "uri",
              description:
                "Ссылка на Web API endpoint с полной информацией об артисте",
              example:
                "https://api.spotify.com/v1/artists/0TnOYISbd1XYRBk9myaseg",
            },
          },
          required: [
            "id",
            "name",
            "type",
            "uri",
            "href",
            "external_urls",
            "followers",
            "genres",
            "images",
            "popularity",
          ],
        },
        TopTracksResponse: {
          allOf: [
            { $ref: "#/components/schemas/Success" },
            {
              type: "object",
              properties: {
                data: {
                  type: "object",
                  properties: {
                    tracks: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Track" },
                    },
                    total: {
                      type: "number",
                      description: "Общее количество треков пользователя",
                      example: 50,
                    },
                    limit: {
                      type: "number",
                      description: "Количество треков в текущем ответе",
                      example: 10,
                    },
                    offset: {
                      type: "number",
                      description: "Смещение от начала списка",
                      example: 0,
                    },
                    timeRange: {
                      type: "string",
                      enum: ["short_term", "medium_term", "long_term"],
                      example: "short_term",
                    },
                  },
                },
              },
            },
          ],
        },

        TopArtistsResponse: {
          allOf: [
            { $ref: "#/components/schemas/Success" },
            {
              type: "object",
              properties: {
                data: {
                  type: "object",
                  properties: {
                    artists: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Artist" },
                    },
                    total: {
                      type: "number",
                      description: "Общее количество исполнителей пользователя",
                      example: 50,
                    },
                    limit: {
                      type: "number",
                      description: "Количество исполнителей в текущем ответе",
                      example: 10,
                    },
                    offset: {
                      type: "number",
                      description: "Смещение от начала списка",
                      example: 0,
                    },
                    timeRange: {
                      type: "string",
                      enum: ["short_term", "medium_term", "long_term"],
                      example: "short_term",
                    },
                  },
                },
              },
            },
          ],
        },
        TopGenresResponse: {
          allOf: [
            { $ref: "#/components/schemas/Success" },
            {
              type: "object",
              properties: {
                data: {
                  type: "object",
                  properties: {
                    genres: {
                      type: "array",
                      description: "Список жанров с процентами",
                      items: {
                        type: "object",
                        properties: {
                          genre: {
                            type: "string",
                            description: "Название жанра",
                            example: "rock",
                          },
                          percent: {
                            type: "number",
                            description: "Процент от общего количества жанров",
                            example: 28.5,
                          },
                        },
                      },
                    },
                    timeRange: {
                      type: "string",
                      enum: ["short_term", "medium_term", "long_term"],
                      example: "short_term",
                    },
                    totalArtists: {
                      type: "number",
                      description:
                        "Количество исполнителей, использованных для анализа",
                      example: 50,
                    },
                    totalGenres: {
                      type: "number",
                      description: "Общее количество уникальных жанров",
                      example: 15,
                    },
                  },
                },
              },
            },
          ],
        },

        TimeRange: {
          type: "object",
          properties: {
            key: {
              type: "string",
              enum: ["short_term", "medium_term", "long_term"],
              example: "short_term",
            },
            name: {
              type: "string",
              example: "Last Month",
            },
            description: {
              type: "string",
              example: "Approximately last 4 weeks",
            },
          },
        },
      },
      parameters: {
        timeRange: {
          name: "timeRange",
          in: "query",
          required: false,
          description: "Временной диапазон для анализа",
          schema: {
            type: "string",
            enum: ["short_term", "medium_term", "long_term"],
            default: "short_term",
          },
        },
        limit: {
          name: "limit",
          in: "query",
          required: false,
          description: "Количество элементов для возврата (1-50)",
          schema: {
            type: "integer",
            minimum: 1,
            maximum: 50,
            default: 10,
          },
        },
        offset: {
          name: "offset",
          in: "query",
          required: false,
          description: "Смещение для пагинации (начиная с 0)",
          schema: {
            type: "integer",
            minimum: 0,
            default: 0,
          },
        },
      },
      responses: {
        BadRequest: {
          description: "Некорректный запрос",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Error" },
              example: {
                success: false,
                error:
                  "Invalid time range. Must be one of: short_term, medium_term, long_term",
              },
            },
          },
        },
        Unauthorized: {
          description: "Требуется авторизация",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Error" },
              example: {
                success: false,
                error: "Spotify access token is required",
                code: "MISSING_TOKEN",
              },
            },
          },
        },
        InternalServerError: {
          description: "Внутренняя ошибка сервера",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Error" },
              example: {
                success: false,
                error: "Internal server error",
              },
            },
          },
        },
      },
    },
    tags: [
      {
        name: "Authentication",
        description: "Авторизация через Spotify OAuth 2.0",
      },
      {
        name: "Statistics",
        description: "Получение музыкальной статистики пользователя",
      },
      {
        name: "Utils",
        description: "Утилитарные эндпоинты",
      },
    ],
  },
  apis: ["./src/routes/*.ts", "./src/controllers/*.ts", "./src/app.ts"],
};

export const specs = swaggerJsdoc(options);
