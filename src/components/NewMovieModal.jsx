import React from 'react';

export const createEmptyMovie = () => ({
  title: '',
  description: '',
  posterURL: '',
  rating: 0,
});

const NewMovieModal = ({
  isOpen,
  movie,
  onFieldChange,
  onSubmit,
  onClose,
}) => {
  if (!isOpen) {
    return null;
  }

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    onFieldChange(name, name === 'rating' ? Number(value) : value);
  };

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-label="Ajouter un film"
      onClick={handleOverlayClick}
    >
      <div className="modal__content">
        <button type="button" className="modal__close" onClick={onClose} aria-label="Fermer">
          X
        </button>
        <h2>Ajouter un nouveau film</h2>
        <form className="new-movie__form" onSubmit={onSubmit}>
          <label>
            Titre
            <input
              type="text"
              name="title"
              value={movie.title}
              onChange={handleInputChange}
              placeholder="Nom du film"
              required
            />
          </label>
          <label>
            Description
            <textarea
              name="description"
              value={movie.description}
              onChange={handleInputChange}
              placeholder="Resume rapide"
              rows="3"
              required
            />
          </label>
          <label>
            URL du poster
            <input
              type="url"
              name="posterURL"
              value={movie.posterURL}
              onChange={handleInputChange}
              placeholder="https://..."
              required
            />
          </label>
          <label>
            Note (0 - 5)
            <input
              type="number"
              name="rating"
              min="0"
              max="5"
              step="1"
              value={movie.rating}
              onChange={handleInputChange}
             
            />
          </label>
          <div className="modal__actions">
            <button type="submit">Ajouter</button>
            <button type="button" onClick={onClose}>Fermer</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewMovieModal;
