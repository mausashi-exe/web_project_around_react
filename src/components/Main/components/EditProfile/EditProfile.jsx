export default function EditProfile() {
  return (
    <form
      className="popup__form"
      name="profile-form"
      id="edit-profile-form"
      noValidate
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_name"
          id="name-input"
          maxLength="40"
          minLength="2"
          name="name"
          placeholder="Nombre"
          required
          type="text"
        />
        <span className="popup__error name-input-error"></span>
      </label>
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_description"
          id="description-input"
          maxLength="200"
          minLength="2"
          name="about"
          placeholder="Acerca de mí"
          required
          type="text"
        />
        <span className="popup__error description-input-error"></span>
      </label>
      <button className="popup__button" type="submit">
        Guardar
      </button>
    </form>
  );
}
