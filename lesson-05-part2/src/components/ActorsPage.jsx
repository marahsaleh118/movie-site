
import { useState } from "react";
import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import { actors } from "../data/actors.js";

function ActorsPage() {
  const [query, setQuery] = useState("");
  const [oscarOnly, setOscarOnly] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const popularActors = actors.filter(actor => actor.popularity >= 90);

  const countries = actors
    .map(actor => actor.country)
    .filter((country, index, array) => array.indexOf(country) === index);

  const filteredActors = actors.filter(actor =>
    actor.name.toLowerCase().includes(query.trim().toLowerCase()) &&
    (!oscarOnly || actor.oscars > 0) &&
    (selectedCountry === "all" || actor.country === selectedCountry)
  );

  const sortedActors = [...filteredActors].sort((a, b) => {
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
  });

  const hasActiveFilters =
    query.trim() !== "" || selectedCountry !== "all" || oscarOnly;

  function clearFilters() {
    setQuery("");
    setSelectedCountry("all");
    setOscarOnly(false);
  }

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
          countries={countries}
          selectedCountry={selectedCountry}
          onCountryChange={setSelectedCountry}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <button
          className={oscarOnly ? "btn btn--active" : "btn"}
          onClick={() => setOscarOnly(!oscarOnly)}
        >
          רק זוכי אוסקר
        </button>

        {hasActiveFilters && (
          <button className="btn" onClick={clearFilters}>
            ניקוי
          </button>
        )}
      </div>

      <ActorList title="כל השחקנים" actors={sortedActors} />
    </>
  );
}

export default ActorsPage;
