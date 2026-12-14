import { useRef, useContext, useState } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";

export default function EditAvatar() {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef();
  const [isValid, setIsValid] = useState(false);

  function handleChange() {
    const url = avatarRef.current.value;
    setIsValid(/^https?:\/\/.+/.test(url));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    handleUpdateAvatar({
      avatar: avatarRef.current.value,
    });
  }

  return (
    <form
      className="popup__form"
      name="avatar-form"
      id="edit-avatar-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_url"
          id="profile-picture-input"
          name="avatar"
          placeholder="Enlace a la imagen"
          required
          type="url"
          ref={avatarRef}
          onChange={handleChange}
        />
        <span className="popup__error profile-picture-input-error">
          {!isValid ? "Introduce una URL válida" : ""}
        </span>
      </label>
      <button
        className="popup__button"
        type="submit"
        disabled={!isValid}
        style={{ opacity: isValid ? 1 : 0.5, cursor: isValid ? "pointer" : "not-allowed" }}
      >
        Guardar
      </button>
    </form>
  );
}