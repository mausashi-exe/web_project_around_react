export default function EditAvatar() {
  return (
    <form
      className="popup__form"
      name="avatar-form"
      id="edit-avatar-form"
      noValidate
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_url"
          id="profile-picture-input"
          name="avatar"
          placeholder="Enlace a la imagen"
          required
          type="url"
        />
        <span className="popup__error profile-picture-input-error"></span>
      </label>
      <button className="popup__button" type="submit">
        Guardar
      </button>
    </form>
  );
}
