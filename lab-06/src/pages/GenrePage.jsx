
import { useParams } from "react-router-dom";
import { movies } from "../data/movies.js";
import MovieList from "../components/MovieList.jsx";

function GenrePage() {
  const { genre } = useParams();

  const genreMovies = movies.filter(
    movie => movie.genre === genre
  );

  return (
    <>
      <section className="page__intro">
        <h1>{genre}</h1>
        <p>כל הסרטים בז'אנר {genre}</p>
      </section>

      <MovieList
        title={`כל הסרטים (${genreMovies.length})`}
        movies={genreMovies}
      />
    </>
  );
}

export default GenrePage;
