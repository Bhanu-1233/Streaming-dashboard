import Image from 'next/image';
import type { Movie } from '../lib/tmdb';
import Link from 'next/link';

export default function HeroBanner({ movie }: { movie: Movie }) {
  const base = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE ?? 'https://image.tmdb.org/t/p';
  const backdrop = movie.backdrop_path ?? movie.poster_path;
  const imageUrl = backdrop ? `${base}/w1280${backdrop}` : null;

  return (
    <section className="relative h-[480px] w-full mb-8">
      {imageUrl ? (
        <div className="absolute inset-0">
          <Image
            src={imageUrl}
            alt={movie.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1280px"
            style={{ objectFit: 'cover' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
        </div>
      ) : (
        <div className="bg-neutral-800 h-full" />
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-4 h-full flex items-end pb-12">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold">{movie.title}</h1>
          <p className="mt-3 truncate-3 opacity-90">{movie.overview}</p>
          <div className="mt-6 flex gap-3">
            <Link href={`/movie/${movie.id}`} className="px-4 py-2 rounded bg-white text-black font-semibold">Play</Link>
            <button className="px-4 py-2 rounded border border-white/20">Add to list</button>
          </div>
        </div>
      </div>
    </section>
  );
}
