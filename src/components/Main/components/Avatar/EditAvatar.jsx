import { useRef, useContext, useState } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";

export default function EditAvatar() {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef();
  const [error, setError] = useState("");
  const [isValid, setIsValid] = useState(false);

  function validate(value) {
    const trimmed = value.trim();
    if (!/^https?:\/\/.+/.test(trimmed)) {
      setError("Introduce una URL válida (http:// o https://)");
      setIsValid(false);
    } else {
      setError("");
      setIsValid(true);
    }
  }

  function handleChange(e) {
    validate(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const value = avatarRef.current.value.trim();
    validate(value);
    if (!/^https?:\/\/.+/.test(value)) return;
    handleUpdateAvatar({ avatar: value });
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
          className={`popup__input popup__input_type_url ${error ? "popup__input_type_error" : ""}`}
          id="profile-picture-input"
          name="avatar"
          placeholder="Enlace a la imagen"
          required
          type="url"
          ref={avatarRef}
          onChange={handleChange}
        />
        <span className={`popup__error profile-picture-input-error ${error ? "popup__error_visible" : ""}`}>
          {error}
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