'use client';
import Link from 'next/link';
import Image from 'next/image';
import type { Movie } from '../lib/tmdb';

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string; }) {
  const base = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE ?? 'https://image.tmdb.org/t/p';
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-3 px-4">{categoryTitle}</h2>
      <div className="overflow-x-auto px-4">
        <div className="flex gap-4">
          {movies.map((m) => {
            const poster = m.poster_path ? `${base}/w500${m.poster_path}` : null;
            return (
              <Link key={m.id} href={`/movie/${m.id}`} className="min-w-[160px] max-w-[160px] shrink-0">
                <div className="rounded-md overflow-hidden bg-neutral-800 hover:scale-105 transition-transform">
                  {poster ? (
                    <div className="relative h-[240px]">
                      <Image src={poster} alt={m.title} fill sizes="160px" style={{ objectFit: 'cover' }} />
                    </div>
                  ) : (
                    <div className="h-[240px] flex items-center justify-center text-sm opacity-60">No image</div>
                  )}
                  <div className="p-2">
                    <h3 className="text-sm font-medium truncate-2">{m.title}</h3>
                    <p className="text-xs opacity-70">{m.release_date}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
