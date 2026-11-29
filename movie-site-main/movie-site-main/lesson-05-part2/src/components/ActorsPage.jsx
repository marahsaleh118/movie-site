
import { useState } from "react";
import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import { actors } from "../data/actors.js";

function ActorsPage() {
  const [query, setQuery] = useState("");
  const [onlyOscars, setOnlyOscars] = useState(false);
  const [country, setCountry] = useState("all");

  const popularActors = actors.filter(
    actor => actor.popularity >= 90
  );

  // יצירת רשימת מדינות ללא כפילויות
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
        />

        <button
          className={onlyOscars ? "btn btn--active" : "btn"}
          onClick={() => setOnlyOscars(!onlyOscars)}
        >
          רק זוכי אוסקר
        </button>
      </div>

      <ActorList title="כל השחקנים" actors={shownActors} />
    </>
  );
}

export default ActorsPage;
