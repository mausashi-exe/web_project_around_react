import { useContext } from "react";
import { CurrentUserContext } from "../../contexts/CurrentUserContext"; // <-- Importación con llaves

import editButton from "../../images/Edit_Button.svg";
import addIcon from "../../images/Add_Icon.svg";
import Popup from "./components/Popup/Popup.jsx";
import NewCard from "./components/NewCard/NewCard.jsx";
import EditProfile from "./components/EditProfile/EditProfile.jsx";
import EditAvatar from "./components/Avatar/EditAvatar.jsx";
import ImagePopup from "./components/ImagePopup/ImagePopup.jsx";
import Card from "./components/Card/Card.jsx";

export default function Main({
  cards,
  onCardLike,
  onCardDelete,
  popup,
  onOpenPopup,
  onClosePopup,
  onAddPlaceSubmit,
}) {
  const { currentUser } = useContext(CurrentUserContext); // <-- Desestructuración con llaves

  const newCardPopup = {
    title: "Nuevo lugar",
    children: <NewCard onAddPlaceSubmit={onAddPlaceSubmit} />,
  };
  const editProfilePopup = {
    title: "Editar Perfil",
    children: <EditProfile />,
  };
  const editAvatarPopup = {
    title: "Cambiar Foto de Perfil",
    children: <EditAvatar />,
  };

  function handleCardClick(card) {
    onOpenPopup({
      children: <ImagePopup card={card} />,
    });
  }

  return (
    <main className="content">
      <section className="profile">
        <div
          className="profile__avatar-container"
          onClick={() => onOpenPopup(editAvatarPopup)}
        >
          <img
            src={currentUser.avatar}
            alt="Foto de perfil"
            className="profile__image"
          />
          <div className="profile__avatar-overlay"></div>
        </div>

        <div className="profile__info">
          <div className="profile__info-group">
            <h1 className="profile__name">{currentUser.name}</h1>
            <img
              src={editButton}
              alt="Icono para editar la información del perfil"
              className="profile__edit-button"
              onClick={() => onOpenPopup(editProfilePopup)}
            />
          </div>
          <p className="profile__description">{currentUser.about}</p>
        </div>

        <div
          className="profile__add-button"
          onClick={() => onOpenPopup(newCardPopup)}
        >
          <img
            src={addIcon}
            alt="Icono para agregar elementos a la galería"
            className="profile__add-button-icon"
          />
        </div>
      </section>

      <section className="elements">
        {cards.map((card) => (
          <Card
            key={card._id}
            card={card}
            onCardClick={handleCardClick}
            onCardLike={onCardLike}
            onCardDelete={onCardDelete}
          />
        ))}
      </section>

      {popup && (
        <Popup onClose={onClosePopup} title={popup.title}>
          {popup.children}
        </Popup>
      )}
    </main>
  );
}