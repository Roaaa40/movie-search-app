import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useFavorites();

  const handleClick = () => {
    navigate(`/movies/${movie.imdbID}`);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation(); 
    toggleFavorite(movie);
  };

  const posterUrl = movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://placehold.co/300x450/cccccc/666666?text=No+Poster';

  const isMovieFavorite = isFavorite(movie.imdbID);

  return (
    <div className="movie-card" onClick={handleClick}>
      <div className="movie-poster">
        <img 
          src={posterUrl} 
          alt={`${movie.Title} poster`}
          onError={(e) => {
            e.target.src = 'https://placehold.co/300x450/cccccc/666666?text=Image+Error';
          }}
        />
        <button 
          className={`favorite-button ${isMovieFavorite ? 'favorited' : ''}`}
          onClick={handleFavoriteClick}
          title={isMovieFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isMovieFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
        <p className="movie-type">{movie.Type.charAt(0).toUpperCase() + movie.Type.slice(1)}</p>
      </div>
    </div>
  );
};

export default MovieCard;
