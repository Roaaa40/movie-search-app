import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const Navigation = () => {
  const location = useLocation();
  const { favorites } = useFavorites();

  return (
    <nav className="navigation">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="nav-logo">
            🎬 Movie Search
          </Link>
          
          <div className="nav-links">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/favorites" 
              className={`nav-link ${location.pathname === '/favorites' ? 'active' : ''}`}
            >
              ❤️ Favorites ({favorites.length})
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
