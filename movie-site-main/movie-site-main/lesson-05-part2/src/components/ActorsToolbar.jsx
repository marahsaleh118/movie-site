
import "./SearchBar.css";

function ActorsToolbar({
  query,
  onQueryChange,
  country,
  onCountryChange,
  countries,
  sortBy,
  onSortChange
}) {
  return (
    <div className="search-bar">
      <label className="search-bar__field search-bar__field--grow">
        <span className="search-bar__label">חיפוש</span>
        <input
          className={
            query.trim() !== ""
              ? "search-bar__input search-bar__input--active"
              : "search-bar__input"
          }
          type="text"
          placeholder="שם השחקן..."
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>

      <label className="search-bar__field">
        <span className="search-bar__label">מדינה</span>
        <select
          className="search-bar__input"
          value={country}
          onChange={(event) => onCountryChange(event.target.value)}
        >
          <option value="all">כל המדינות</option>

          {countries.map(countryName => (
            <option key={countryName} value={countryName}>
              {countryName}
            </option>
          ))}
        </select>
      </label>

      <label className="search-bar__field">
        <span className="search-bar__label">מיון</span>
        <select
          className="search-bar__input"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="name">לפי שם</option>
          <option value="age">לפי גיל</option>
          <option value="popularity">לפי פופולריות</option>
          <option value="movies">לפי מספר סרטים</option>
        </select>
      </label>
    </div>
  );
}

export default ActorsToolbar;
