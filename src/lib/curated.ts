import type { OMDBMedia } from "../types";

export interface MoodCategory {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  searchQuery: string;
  items: OMDBMedia[];
}

export const PINTEREST_MOODS: MoodCategory[] = [
  {
    id: "romcom",
    name: "Cozy Rom-Coms & Romance",
    emoji: "🌸",
    tagline: "Soft glances, warm coffee & butterflies in your stomach",
    searchQuery: "romance",
    items: [
      {
        Title: "Pride & Prejudice",
        Year: "2005",
        imdbID: "tt0414387",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTA4NDI2NzkwODheQTJeQWpwZ15BbWU3MDQ3NDM3OQ@@._V1_SX300.jpg",
      },
      {
        Title: "La La Land",
        Year: "2016",
        imdbID: "tt3783958",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_SX300.jpg",
      },
      {
        Title: "About Time",
        Year: "2013",
        imdbID: "tt2194499",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTA1ODUzMDA3NzFeQTJeQWpwZ15BbWU3MDgxMTYxNTk@._V1_SX300.jpg",
      },
      {
        Title: "10 Things I Hate About You",
        Year: "1999",
        imdbID: "tt0147800",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BMmVhZjhhQDAtTSZkOC00NzBhLWE0ODctZTM1NmExMzQ1YTg1XkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
      },
      {
        Title: "The Notebook",
        Year: "2004",
        imdbID: "tt0332280",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTk3OTM5Nzg5M15BMl5BanBnXkFtZTYwMzA0ODI3._V1_SX300.jpg",
      },
      {
        Title: "Before Sunrise",
        Year: "1995",
        imdbID: "tt0112471",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BZDdiZTAwYzAtMDI3Ni00OTRjLTkzN2UtMGE3MDMyZmU4NTU4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
      },
    ],
  },
  {
    id: "ghibli",
    name: "Aesthetic Cinema & Ghibli",
    emoji: "✨",
    tagline: "Dreamy color palettes, pastoral comfort & timeless wonder",
    searchQuery: "ghibli",
    items: [
      {
        Title: "Howl's Moving Castle",
        Year: "2004",
        imdbID: "tt0347149",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BNmM4YTFmMmItMGE3Yy00MmRkLTlmZGEtMzZlOTQzYjk3MzA2XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
      },
      {
        Title: "Spirited Away",
        Year: "2001",
        imdbID: "tt0245429",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE5LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
      },
      {
        Title: "Little Women",
        Year: "2019",
        imdbID: "tt3281549",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BY2QzYTQyYzItMzAwYi00YjZlLThjNTUtNzMyMDdkYzJiNWM4XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
      },
      {
        Title: "Amélie",
        Year: "2001",
        imdbID: "tt0211915",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BNDg4NjM1YjMtYmNhZC00MjM0LWFiZmYtNGY1YjA3MzZmODc5XkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
      },
      {
        Title: "Past Lives",
        Year: "2023",
        imdbID: "tt13238346",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BOTkzYmMxNTItZDAxNC00NGM0LWIyODMtMWYzMzRkMjIyMTE1XkEyXkFqcGdeQXVyMTAyMjQ3NzMz._V1_SX300.jpg",
      },
      {
        Title: "Emma.",
        Year: "2020",
        imdbID: "tt9244556",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BN2E2YjZlOGQtMmFkNy00MTE2LTkwMGMtZDNkYmU3OGE3YWY4XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
      },
    ],
  },
  {
    id: "comfort",
    name: "Late Night Comfort Binge",
    emoji: "🌙",
    tagline: "Wrap in a blanket with scented candles & tea",
    searchQuery: "gilmore",
    items: [
      {
        Title: "Gilmore Girls",
        Year: "2000–2007",
        imdbID: "tt0238784",
        Type: "series",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTY3MDk0MDUzMl5BMl5BanBnXkFtZTcwNTg2MzI4OA@@._V1_SX300.jpg",
      },
      {
        Title: "Normal People",
        Year: "2020",
        imdbID: "tt9059760",
        Type: "series",
        Poster: "https://m.media-amazon.com/images/M/MV5BODg3ZjA2MTAtYjg1Yy00YWUzLThlYzEtYzdmODRjNmE3YjcxXkEyXkFqcGdeQXVyMTAwMzM3NDI3._V1_SX300.jpg",
      },
      {
        Title: "Fleabag",
        Year: "2016–2019",
        imdbID: "tt5687612",
        Type: "series",
        Poster: "https://m.media-amazon.com/images/M/MV5BMjA4MzU5NzQxNV5BMl5BanBnXkFtZTgwOTg3MDA5NzM@._V1_SX300.jpg",
      },
      {
        Title: "The Summer I Turned Pretty",
        Year: "2022–",
        imdbID: "tt9288030",
        Type: "series",
        Poster: "https://m.media-amazon.com/images/M/MV5BNjE4MzIzMWYtNWY1NC00MDJjLWEzNTItNWIxMTY3NWFlZDM2XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg",
      },
      {
        Title: "Heartstopper",
        Year: "2022–",
        imdbID: "tt10638036",
        Type: "series",
        Poster: "https://m.media-amazon.com/images/M/MV5BODFjNDY5OWYtY2FiMC00MDRjLWJjMmEtZTJlMDFkZWU4OWY4XkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg",
      },
      {
        Title: "Friends",
        Year: "1994–2004",
        imdbID: "tt0108778",
        Type: "series",
        Poster: "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwODMtOWViOWY3ODRlNmQ4XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
      },
    ],
  },
  {
    id: "trending",
    name: "Trending & Girlhood Classics",
    emoji: "🎀",
    tagline: "Pink ribbons, iconic fashion, cult aesthetics",
    searchQuery: "barbie",
    items: [
      {
        Title: "Barbie",
        Year: "2023",
        imdbID: "tt1517268",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljZDBmODSTXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg",
      },
      {
        Title: "Clueless",
        Year: "1995",
        imdbID: "tt0112697",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BMjEwNjY0OTk3N15BMl5BanBnXkFtZTgwNTMwMTQxMTE@._V1_SX300.jpg",
      },
      {
        Title: "Legally Blonde",
        Year: "2001",
        imdbID: "tt0250494",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BNTEyNjUwMTkxMV5BMl5BanBnXkFtZTcwNjk0NDk0Mw@@._V1_SX300.jpg",
      },
      {
        Title: "Mamma Mia!",
        Year: "2008",
        imdbID: "tt0795421",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTA2MDU0MjM0MzReQTJeQWpwZ15BbWU3MDYwNzgwNzE@._V1_SX300.jpg",
      },
      {
        Title: "The Devil Wears Prada",
        Year: "2006",
        imdbID: "tt0458352",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BZjMzNTJkNWYtYWI5Ny00OTc5LWE1YjctNjMzZDAzMWIyODAzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
      },
      {
        Title: "Lady Bird",
        Year: "2017",
        imdbID: "tt5929750",
        Type: "movie",
        Poster: "https://m.media-amazon.com/images/M/MV5BODhkZGE0NDQtZDc0Zi00YmQ4LWExNmUtZTY4ZTk3YzJhMjk4XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
      },
    ],
  },
];
