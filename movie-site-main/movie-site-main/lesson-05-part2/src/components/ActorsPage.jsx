
import { useState } from "react";
import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import { actors } from "../data/actors.js";

function ActorsPage() {
  const [query, setQuery] = useState("");
  const [onlyOscars, setOnlyOscars] = useState(false);
  const [country, setCountry] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const popularActors = actors.filter(
    actor => actor.popularity >= 90
  );

  const countries = actors
    .map(actor => actor.country)
    .filter((country, index, arr) => arr.indexOf(country) === index);

  const text = query.trim().toLowerCase();

  const shownActors = actors.filter(actor => {
    const matchesSearch = actor.name.toLowerCase().includes(text);
    const matchesOscar = !onlyOscars || actor.oscars > 0;
    const matchesCountry = country === "all" || actor.country === country;

    return matchesSearch && matchesOscar && matchesCountry;
  });

  function compareActors(a, b) {
    if (sortBy === "age") {
      return b.birthYear - a.birthYear;
    }

    if (sortBy === "popularity") {
      return b.popularity - a.popularity;
    }

    if (sortBy === "movies") {
      return b.movieIds.length - a.movieIds.length;
    }

    return a.name.localeCompare(b.name);
  }

  const sortedActors = [...shownActors].sort(compareActors);

  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>

      <ActorList title="שחקנים פופולריים" actors={popularActors} />

      <div className="toolbar">
        <ActorsToolbar
          query={query}
          onQueryChange={setQuery}
          country={country}
          onCountryChange={setCountry}
          countries={countries}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

<button
  className={onlyOscars ? "btn btn--active" : "btn"}
  onClick={() => setOnlyOscars(!onlyOscars)}
>
  רק זוכי אוסקר
</button>
{(query.trim() !== "" || country !== "all" || onlyOscars) && (
  <button
    className="btn"
    onClick={() => {
      setQuery("");
      setCountry("all");
      setOnlyOscars(false);
    }}
  >
    ניקוי
  </button>
)}
      </div>

      <ActorList
  title={`כל השחקנים (${sortedActors.length})`}
  actors={sortedActors}
/>
    </>
  );
}

export default ActorsPage;
