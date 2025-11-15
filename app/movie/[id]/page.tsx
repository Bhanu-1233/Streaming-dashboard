import { getMovieById } from '../../../lib/tmdb';
import Image from 'next/image';

type Props = { params: { id: string } };

export default async function MovieDetail({ params }: Props) {
  const movie = await getMovieById(params.id);
  const base = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE ?? 'https://image.tmdb.org/t/p';
  const poster = movie.poster_path ? `${base}/w780${movie.poster_path}` : null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3">
          <div className="relative h-[420px] md:h-[600px] rounded-md overflow-hidden bg-neutral-800">
            {poster ? (
              <Image src={poster} alt={movie.title} fill sizes="(max-width: 768px) 100vw, 300px" style={{ objectFit: 'cover' }} />
            ) : (
              <div className="h-full flex items-center justify-center">No image</div>
            )}
          </div>
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="mt-3 opacity-90">{movie.overview}</p>

          <div className="mt-6 flex flex-col gap-2 text-sm opacity-80">
            <div><strong>Release:</strong> {movie.release_date}</div>
            <div><strong>Runtime:</strong> {movie.runtime ?? '—'} mins</div>
            <div><strong>Genres:</strong> {movie.genres?.map(g => g.name).join(', ')}</div>
            {movie.homepage && <div><a href={movie.homepage} target="_blank" rel="noreferrer" className="underline">Official site</a></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
