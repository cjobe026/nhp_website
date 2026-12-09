'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getFilms } from '../../lib/firestore';
import type { Film } from '../../lib/firestore';

// Films are loaded from Firestore in the browser, so films added in the CMS show up
// without rebuilding the static site.
export default function Films() {
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getFilms()
      .then(setFilms)
      .catch((err) => {
        console.error('Failed to load films:', err);
        setFailed(true);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen p-8 pt-24 bg-white">
      <h3 className="text-3xl font-bold text-center mb-8 text-black">Our Films</h3>
      <div className="max-w-6xl mx-auto">
        {loading ? (
          <p className="text-center text-gray-600">Loading...</p>
        ) : failed ? (
          <p className="text-center text-gray-600">Films could not be loaded. Please try again later.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {films
              .filter((film) => !film.hidden)
              .sort((a, b) => (parseInt(b.Year) || 0) - (parseInt(a.Year) || 0))
              .map((film) => {
                const posterPath =
                  film.posterPath ||
                  `/scene-photos/${film.name.toLowerCase().replace(/\s+/g, '-')}/poster1.jpg`;

                return (
                  <Link
                    key={film.id}
                    href={`/film?film=${encodeURIComponent(film.name)}`}
                    className="hover:opacity-80 transition-opacity"
                  >
                    <img
                      className="w-full aspect-[2/3] object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                      src={posterPath}
                      alt={`${film.name} Poster`}
                    />
                  </Link>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
