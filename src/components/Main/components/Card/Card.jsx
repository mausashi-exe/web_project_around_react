export default function Card(props) {
  const { card, onCardClick } = props;
  const { name, link, isLiked } = card;

  return (
    <article className="element">
      <img
        className="element__image"
        src={link}
        alt={name}
        onClick={() => onCardClick(card)}
      />
      <button
        aria-label="Delete card"
        className="element__trash"
        type="button"
      />
      <div className="element__info">
        <h2 className="element__name">{name}</h2>
        <button
          aria-label="Like card"
          type="button"
          className={`element__like ${isLiked ? "element__like_active" : ""}`}
        />
      </div>
    </article>
  );
}
