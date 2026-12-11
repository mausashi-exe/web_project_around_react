import { useContext } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";
import trashIcon from "../../../../images/Trash.svg";

export default function Card(props) {
  const { card, onCardClick, onCardLike, onCardDelete } = props;
  const { name, link, isLiked, owner } = card;
  
  const context = useContext(CurrentUserContext);
  
  // Si el contexto existe, extraemos currentUser. Si no, usamos un objeto vacío.
  const currentUser = context ? context.currentUser : {};

  // Verificación de seguridad por si los datos del usuario aún no han cargado
  const isOwn = owner === (currentUser ? currentUser._id : null);
  
  const cardDeleteButtonClassName = `element__trash ${
    isOwn ? "element__trash_visible" : "element__trash_hidden"
  }`;

  const cardLikeButtonClassName = `element__like ${
    isLiked ? "element__like_active" : ""
  }`;

  function handleLikeClick() {
    onCardLike(card);
  }

  function handleDeleteClick() {
    onCardDelete(card);
  }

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
        className={cardDeleteButtonClassName}
        type="button"
        onClick={handleDeleteClick}
      >
        <img src={trashIcon} alt="Eliminar" style={{ width: "100%", height: "100%" }} />
      </button>
      <div className="element__info">
        <h2 className="element__name">{name}</h2>
        <button
          aria-label="Like card"
          type="button"
          className={cardLikeButtonClassName}
          onClick={handleLikeClick}
        />
      </div>
    </article>
  );
}