import { getPopularMovies, type Movie } from '../lib/tmdb';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';

export default async function HomePage() {
  const movies = await getPopularMovies(1);
  const hero: Movie | undefined = movies[0];
  const trending = movies.slice(0, 8);
  const popular = movies.slice(8, 16);
  const more = movies.slice(16, 24);

  return (
    <div className="max-w-6xl mx-auto">
      {hero && <HeroBanner movie={hero} />}
      <MovieRow movies={trending} categoryTitle="Trending" />
      <MovieRow movies={popular} categoryTitle="Popular" />
      <MovieRow movies={more} categoryTitle="More to watch" />
    </div>
  );
}
