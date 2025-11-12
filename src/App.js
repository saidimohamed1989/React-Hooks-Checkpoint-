import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import Filter from './components/Filter';
import MovieList from './components/MovieList';
import NewMovieModal, { createEmptyMovie } from './components/NewMovieModal';
import { rawMovies } from './data/movies';

const initialMovies = rawMovies.map(({ rate, posterUrl, ...rest }) => ({
  ...rest,
  rating: rate,
  posterURL: posterUrl,
}));

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [newMovie, setNewMovie] = useState(createEmptyMovie);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);

  // Memoize filtering so the list re-computes only when dependencies change.
  const filteredMovies = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();
    return movies.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(normalizedTerm);
      const matchesRating = ratingFilter === '' ? true : movie.rating === ratingFilter;
      return matchesTitle && matchesRating;
    });
  }, [movies, searchTerm, ratingFilter]);

  const displayedMovies = useMemo(
    () => filteredMovies.slice(0, visibleCount),
    [filteredMovies, visibleCount]
  );

  useEffect(() => {
  setVisibleCount(4);
  }, [searchTerm, ratingFilter]);

  const handleModalFieldChange = (name, value) => {
    setNewMovie((previousMovie) => ({
      ...previousMovie,
      [name]: value,
    }));
  };

  const openModal = () => {
    setNewMovie(createEmptyMovie());
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setNewMovie(createEmptyMovie());
  };

  const handleAddMovie = (event) => {
    event.preventDefault();
    if (!newMovie.title.trim() || !newMovie.description.trim() || !newMovie.posterURL.trim()) {
      return;
    }

    const sanitizedRating = Number.isNaN(newMovie.rating) ? 0 : Math.min(Math.max(newMovie.rating, 0), 5);
    const movieToAdd = {
      id: Date.now(),
      title: newMovie.title.trim(),
      description: newMovie.description.trim(),
      posterURL: newMovie.posterURL.trim(),
      rating: sanitizedRating,
    };

    setMovies((existingMovies) => [...existingMovies, movieToAdd]);
    closeModal();
  };

  const showMoreMovies = () => {
  setVisibleCount((count) => Math.min(count + 4, filteredMovies.length));
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>MOVIES APP</h1>
      </header>

      <Filter
        titleValue={searchTerm}
        ratingValue={ratingFilter}
        onTitleChange={setSearchTerm}
        onRatingChange={setRatingFilter}
      />

      <main className="app-main">
        <section className="new-movie-trigger">
          <button type="button" className="new-movie__trigger-button" onClick={openModal}>
            Ajouter un film
          </button>
        </section>

        <MovieList movies={displayedMovies} />

        {filteredMovies.length > visibleCount && (
          <div className="load-more">
            <button type="button" className="load-more__button" onClick={showMoreMovies}>
              Afficher plus
            </button>
          </div>
        )}
      </main>

      <NewMovieModal
        isOpen={isModalOpen}
        movie={newMovie}
        onFieldChange={handleModalFieldChange}
        onSubmit={handleAddMovie}
        onClose={closeModal}
      />
    </div>
  );
}

export default App;
