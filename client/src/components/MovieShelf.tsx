import { Star } from 'lucide-react';
import type { Resource } from '../types';

const posters: Record<string,string> = { 'movie-interstellar':'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', 'movie-inception':'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', 'movie-matrix':'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' };
const imdbRatings: Record<string, number> = { 'movie-the-hunt-jagten': 8.3, 'movie-the-sixth-sense': 8.2, 'movie-the-boondocks': 8.5, 'movie-the-wash': 4.8, 'movie-dexter': 8.6, 'movie-friday': 7.2, 'movie-john-wick': 7.5, 'movie-mr-robot': 8.5 };
export function MovieShelf({ movies, showDetails }: { movies: Resource[]; showDetails: (movie: Resource) => void }) {
  const groups = movies.reduce<Record<string, Resource[]>>((acc, movie) => {
    (acc[movie.category] ||= []).push(movie);
    return acc;
  }, {});
  return <section className="movie-shelf" aria-label="Movie library">
    {Object.entries(groups).map(([category, items]) => <div className="movie-category" key={category}>
      <div className="movie-section-title"><h2>{category}</h2><span>{items.length} ta film</span></div>
      <div className="movie-poster-row">{items.map((movie, index) => { const poster = movie.image || posters[movie.id] || `https://placehold.co/500x750/172554/e2e8f0?text=${encodeURIComponent(movie.title)}`; const rating = imdbRatings[movie.id] ?? movie.rating ?? 0; return <button className="movie-poster-card" key={movie.id} onClick={() => showDetails(movie)}><div className="movie-poster" style={{backgroundImage:`url(${poster})`}}><span className="movie-rank">{String(index + 1).padStart(2, '0')}</span></div><strong>{movie.title}</strong><span>{movie.category}</span><div className="movie-rating">{Array.from({length:5},(_,i)=><Star key={i} size={12} fill={i < Math.round(rating / 2) ? 'currentColor' : 'none'}/>)}<b>{rating.toFixed(1)}</b></div></button>; })}</div>
    </div>)}
  </section>;
}
