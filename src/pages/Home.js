import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchMovies = async (query) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(
        `http://www.omdbapi.com/?s=${query}&apikey=ad5bf20e`
      );
      const data = await response.json();
      
      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setError(data.Error || 'No movies found');
        setMovies([]);
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <div className="container">
        <h1 className="title">🎬 Movie Search App</h1>
        <SearchBar onSearch={fetchMovies} />
        
        {loading && <div className="loading">Searching for movies...</div>}
        {error && <div className="error">{error}</div>}
        
        <MovieList movies={movies} />
      </div>
    </div>
  );
};

export default Home;
