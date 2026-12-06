
import "./ActorCard.css";

function ActorCard({
  id,
  name,
  birthYear,
  country,
  popularity,
  oscars,
  photo,
  movieCount,
  isSelected,
  onSelect
}) {
  const age = new Date().getFullYear() - birthYear;

  return (
    <article
      className={`actor-card actor-card--clickable ${
        isSelected ? "actor-card--selected" : ""
      }`}
      onClick={() => onSelect(id)}
    >
      <img className="actor-card__photo" src={photo} alt={name} />
      <div className="actor-card__body">
        <h3 className="actor-card__name">{name}</h3>
        <p className="actor-card__meta">
          {country} · גיל {age}
        </p>
        <div className="actor-card__footer">
          <span className="actor-card__popularity">
            פופולריות {popularity}
          </span>
          <span>{movieCount} סרטים</span>
          {oscars > 0 && (
            <span className="actor-card__oscar">🏆 {oscars}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ActorCard;
