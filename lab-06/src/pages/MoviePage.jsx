
import { useParams, Link } from "react-router-dom";
import { movies } from "../data/movies.js";
import { actors } from "../data/actors.js";
import "./MoviePage.css";

function MoviePage() {
  const { id } = useParams();

  const movie = movies.find(movie => String(movie.id) === id);

  if (!movie) {
    return <h1>404 - הסרט לא נמצא</h1>;
  }

  const cast = actors.filter(actor =>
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
        <h1 className="movie-page__title">{movie.title}</h1>

        <p className="movie-page__meta">
          {movie.year} · {movie.duration} דק׳ · {movie.genre}
        </p>

        <p className="movie-page__rating">★ {movie.rating}</p>

        <p className={movie.available ? "movie-page__status movie-page__status--on" : "movie-page__status"}>
          {movie.available ? "זמין לצפייה" : "לא זמין כרגע"}
        </p>

        <h2 className="movie-page__subtitle">משחקים</h2>

        {cast.length === 0 ? (
          <p className="movie-page__empty">אין מידע על השחקנים.</p>
        ) : (
          <ul className="movie-page__cast">
            {cast.map(actor => (
              <li className="movie-page__actor" key={actor.id}>
                <img src={actor.photo} alt={actor.name} />
                <span>{actor.name}</span>
              </li>
            ))}
          </ul>
        )}

        <Link className="btn" to="/">
          חזרה לקטלוג
        </Link>
      </div>
    </article>
  );
}

export default MoviePage;
