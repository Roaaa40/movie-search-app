import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await fetch(
          `http://www.omdbapi.com/?i=${id}&apikey=ad5bf20e`
        );
        const data = await response.json();
        
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Movie not found');
        }
      } catch (err) {
        setError('Failed to fetch movie details');
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  const handleFavoriteClick = () => {
    if (movie) {
      toggleFavorite(movie);
    }
  };

  if (loading) {
    return <div className="loading">Loading movie details...</div>;
  }

  if (error) {
    return (
      <div className="error-page">
        <h2>Error: {error}</h2>
        <button onClick={() => navigate('/')} className="back-button">
          Back to Search
        </button>
      </div>
    );
  }

  if (!movie) {
    return <div className="error">No movie data available</div>;
  }

  const posterUrl = movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://placehold.co/400x600/cccccc/666666?text=No+Poster';

  const isMovieFavorite = isFavorite(movie.imdbID);

  return (
    <div className="movie-details">
      <div className="container">
        <div className="details-header">
          <button onClick={() => navigate('/')} className="back-button">
            ← Back to Search
          </button>
          
          <button 
            onClick={handleFavoriteClick}
            className={`favorite-detail-button ${isMovieFavorite ? 'favorited' : ''}`}
            title={isMovieFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isMovieFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
          </button>
        </div>
        
        <div className="details-content">
          <div className="details-poster">
            <img src={posterUrl} alt={`${movie.Title} poster`} />
          </div>
          
          <div className="details-info">
            <h1 className="details-title">{movie.Title}</h1>
            <div className="details-meta">
              <span className="year">{movie.Year}</span>
              <span className="rating">{movie.Rated}</span>
              <span className="runtime">{movie.Runtime}</span>
            </div>
            
            <div className="details-section">
              <h3>Plot</h3>
              <p>{movie.Plot}</p>
            </div>
            
            <div className="details-section">
              <h3>Director</h3>
              <p>{movie.Director}</p>
            </div>
            
            <div className="details-section">
              <h3>Cast</h3>
              <p>{movie.Actors}</p>
            </div>
            
            <div className="details-section">
              <h3>Genre</h3>
              <p>{movie.Genre}</p>
            </div>
            
            {movie.imdbRating !== 'N/A' && (
              <div className="details-section">
                <h3>IMDb Rating</h3>
                <p className="rating-score">{movie.imdbRating}/10</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
