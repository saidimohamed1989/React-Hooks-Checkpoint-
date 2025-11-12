import React from 'react';

const Filter = ({ titleValue, ratingValue, onTitleChange, onRatingChange }) => {
  const handleRatingChange = (event) => {
    const { value } = event.target;
    onRatingChange(value === '' ? '' : Number(value));
  };

  return (
    <section className="filters">
      <div className="filters__field">
        <label htmlFor="titleFilter">Titre</label>
        <input
          id="titleFilter"
          type="text"
          value={titleValue}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Rechercher par titre"
        />
      </div>
      <div className="filters__field">
        <label htmlFor="ratingFilter">Note exacte</label>
        <input
          id="ratingFilter"
          type="number"
          min="0"
          max="5"
          step="1"
          value={ratingValue}
          onChange={handleRatingChange}
        />
      </div>
    </section>
  );
};

export default Filter;
