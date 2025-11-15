export const TMDB_BASE = 'https://api.themoviedb.org/3';

const V3_KEY = process.env.TMDB_API_KEY;        // 32-char hex
const V4_TOKEN = process.env.TMDB_ACCESS_TOKEN; // Bearer token (JWT-like)

function looksLikePlaceholder(v?: string | null) {
  if (!v) return false;
  const lower = v.toLowerCase().trim();
  return lower.includes('your_real_key') || lower.includes('your_v3') || lower.includes('your_v4') || lower.includes('paste') || lower.includes('your');
}

if ((!V3_KEY && !V4_TOKEN) || looksLikePlaceholder(V3_KEY) || looksLikePlaceholder(V4_TOKEN)) {
  throw new Error('TMDB credentials missing. Set TMDB_API_KEY (v3 32-hex) or TMDB_ACCESS_TOKEN (v4 Bearer) in .env.local');
}

export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  vote_average?: number;
};

export type MovieDetail = Movie & {
  genres?: { id: number; name: string }[];
  runtime?: number;
  homepage?: string;
};

async function tmdbFetch<T>(path: string) {
  const baseUrl = `${TMDB_BASE}${path}`;
  const url = V4_TOKEN
    ? baseUrl // v4 uses header auth
    : `${baseUrl}${path.includes('?') ? '&' : '?'}api_key=${V3_KEY}&language=en-US`;

  const res = await fetch(url, {
    headers: V4_TOKEN
      ? { Accept: 'application/json', Authorization: `Bearer ${V4_TOKEN}` }
      : { Accept: 'application/json' },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`TMDB fetch failed: ${res.status} ${res.statusText} for ${url}
${text}`);
  }
  return (await res.json()) as T;
}

export async function getPopularMovies(page = 1) {
  const data = await tmdbFetch<{ page: number; results: Movie[] }>(`/movie/popular?page=${page}`);
  return data.results;
}

export async function getMovieById(id: string | number) {
  return tmdbFetch<MovieDetail>(`/movie/${id}`);
}

export async function searchMovies(query: string) {
  const result = await tmdbFetch<{ results: Movie[] }>(`/search/movie?query=${encodeURIComponent(query)}`);
  return result.results;
}
