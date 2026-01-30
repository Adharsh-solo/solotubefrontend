import React from 'react';
import './MovieRow.css';

function MovieRow({ title, movies, onMovieClick }) {
  return (
    <div className="movie-row">
      <h2 className="movie-row-title">{title}</h2>
      <div className="movie-row-posters">
        {movies && movies.length > 0 ? (
          movies.map((movie) => (
            <div 
              key={movie.imdbID} 
              className="movie-poster"
              onClick={() => onMovieClick && onMovieClick(movie)}
            >
              <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                alt={movie.Title}
              />
              <div className="movie-info">
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: 'white' }}>No movies available</p>
        )}
      </div>
    </div>
  );
}

export default MovieRow;

