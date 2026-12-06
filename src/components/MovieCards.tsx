import { Link } from "react-router";
import { averageRating, formatRunTime, releaseYear } from "../movies";
import type { Movie } from "../movies";

// Every card is a React Router <Link> to /movies/{id}

export function Featured({ movie }: { movie: Movie }) {
  const avg = averageRating(movie.criticReview);
  return (
    <Link to={`/movies/${movie.id}`} className="ss-featured">
      <div className="ss-featured-media">
        <img src={movie.imageUrl} alt="" className="ss-featured-backdrop" aria-hidden="true" />
        <img src={movie.imageUrl} alt={`${movie.title} poster`} className="ss-featured-poster" />
        {movie.nowPlaying && <span className="ss-flag">Now Playing</span>}
      </div>
      <div className="ss-label mt-3">
        {movie.genre?.title} · {movie.audienceRating?.title}
      </div>
      <h3 className="ss-featured-title">{movie.title}</h3>
      <p className="ss-featured-synopsis">{movie.synopsis}</p>
      <div className="ss-meta">
        {releaseYear(movie)} · {formatRunTime(movie.runTime)}
        {avg !== null && (
          <>
            {" "}· <span className="ss-star">★</span> {avg.toFixed(1)}
          </>
        )}
      </div>
    </Link>
  );
}

export function ListItem({ movie, label }: { movie: Movie; label: string }) {
  return (
    <Link to={`/movies/${movie.id}`} className="ss-list-item">
      <img src={movie.imageUrl} alt="" className="ss-list-thumb" />
      <div>
        <div className="ss-label">{label}</div>
        <h3 className="ss-list-title">{movie.title}</h3>
        <div className="ss-meta">
          {releaseYear(movie)} · {formatRunTime(movie.runTime)}
        </div>
      </div>
    </Link>
  );
}

export function MovieTile({ movie }: { movie: Movie }) {
  const avg = averageRating(movie.criticReview);
  return (
    <Link to={`/movies/${movie.id}`} className="ss-tile">
      <div className="ss-tile-media">
        <img src={movie.imageUrl} alt={`${movie.title} poster`} loading="lazy" />
        {movie.nowPlaying && <span className="ss-flag">Now Playing</span>}
      </div>
      <div className="ss-label mt-3">
        {movie.genre?.title} · {movie.audienceRating?.title}
      </div>
      <h3 className="ss-tile-title">{movie.title}</h3>
      <div className="ss-meta">
        {releaseYear(movie)} · {formatRunTime(movie.runTime)}
        {avg !== null && (
          <>
            {" "}· <span className="ss-star">★</span> {avg.toFixed(1)}
          </>
        )}
      </div>
    </Link>
  );
}