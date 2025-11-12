import React, { useMemo } from 'react';

const MovieCard = ({ movie }) => {
  const { title, description, posterURL, trailer, rating = 0 } = movie;

  const renderStars = (ratingValue) => {
    const totalStars = 5;
    const normalized = Math.max(0, Math.min(totalStars, ratingValue));
    const fullStars = Math.floor(normalized);
    const hasHalfStar = normalized - fullStars >= 1;
    const emptyStars = totalStars - fullStars - (hasHalfStar ? 1 : 0);

    return [
      ...Array.from({ length: fullStars }, (_, index) => (
        <span key={`full-${index}`} className="movie-card__star movie-card__star--full" />
      )),
      hasHalfStar ? <span key="half" className="movie-card__star movie-card__star--half" /> : null,
      ...Array.from({ length: emptyStars }, (_, index) => (
        <span key={`empty-${index}`} className="movie-card__star movie-card__star--empty" />
      )),
    ].filter(Boolean);
  };

  const starElements = useMemo(() => renderStars(rating), [rating]);

  return (
    <article className="movie-card">
      <img className="movie-card__poster" src={posterURL} alt={`${title} poster`} />
      <div className="movie-card__content">
        <h3 className="movie-card__title">{title}</h3>
        <p className="movie-card__description">{description}</p>
        <div className="movie-card__rating">
          <div className="movie-card__stars" aria-hidden="true">
            {starElements}
          </div>
          <span className="movie-card__rating-value">{rating.toFixed(1)}/5</span>
        </div>
        {trailer ? (
          <a
            className="movie-card__trailer"
            href={trailer}
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir le trailer
          </a>
        ) : null}
      </div>
    </article>
  );
};

export default MovieCard;
