import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import MovieCard from '../components/MovieCard';

const Favorites = () => {
  const { favorites, clearAllFavorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <div className="container">
          <div className="empty-state">
            <h1>❤️ Your Favorites</h1>
            <div className="empty-content">
              <h2>No favorites yet!</h2>
              <p>Start browsing movies and click the heart button to save your favorites.</p>
              <a href="/" className="browse-button">
                🎬 Browse Movies
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites">
      <div className="container">
        <div className="favorites-header">
          <h1>❤️ Your Favorites ({favorites.length} movies)</h1>
          <button 
            onClick={clearAllFavorites}
            className="clear-button"
            title="Clear all favorites"
          >
            🗑️ Clear All
          </button>
        </div>
        
        <div className="movie-grid">
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorites;
