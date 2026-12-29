
import { NavLink } from "react-router";

function GenresNav({ movies }) {
  // מציאת הסרט הראשון מכל ז'אנר
  const firstMovies = movies.filter(movie =>
    movies.find(other => other.genre === movie.genre) === movie
  );

  // יצירת רשימת ז'אנרים ללא כפילויות
  const genres = firstMovies.map(movie => movie.genre);

  return (
    <nav className="genres-nav">
      {genres.map(genre => (
        <NavLink
          key={genre}
          className={({ isActive }) =>
            isActive ? "btn btn--active" : "btn"
          }
          to={`/genres/${genre}`}
        >
          {genre}
        </NavLink>
      ))}
    </nav>
  );
}

export default GenresNav;
