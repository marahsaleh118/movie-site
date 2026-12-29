
import { useParams, Link } from "react-router";
import { movies } from "../data/movies.js";
import { actors } from "../data/actors.js";
import MovieNav from "../components/MovieNav.jsx";
import "./MoviePage.css";

function MoviePage() {
  const { id } = useParams();

  const movie = movies.find(movie => String(movie.id) === id);

  if (!movie) {
    return <h1>404 - הסרט לא נמצא</h1>;
  }

  const movieActors = actors.filter(actor =>
    actor.movieIds.includes(movie.id)
  );

  return (
    <article className="movie-page">
      <img
        className="movie-page__poster"
        src={movie.poster}
        alt={movie.title}
      />

      <div className="movie-page__info">
        <MovieNav movies={movies} currentId={movie.id} />

        <h1 className="movie-page__title">{movie.title}</h1>

        <p className="movie-page__meta">
          {movie.year} · {movie.duration} דק׳ · {movie.genre}
        </p>

        <p className="movie-page__rating">
          ★ {movie.rating}
        </p>

        {movie.available && (
          <p>זמין לצפייה</p>
        )}

        <h2>משחקים</h2>

        {movieActors.length > 0 ? (
          <ul>
            {movieActors.map(actor => (
              <li key={actor.id}>
                <img
                  src={actor.photo}
                  alt={actor.name}
                />
                {actor.name}
              </li>
            ))}
          </ul>
        ) : (
          <p>אין מידע על שחקנים בסרט הזה.</p>
        )}

        <Link className="btn" to="/">
          חזרה לקטלוג
        </Link>
      </div>
    </article>
  );
}

export default MoviePage;
