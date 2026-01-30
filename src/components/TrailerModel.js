import React from 'react';
import './TrailerModel.css';

function TrailerModal({ trailerUrl, movieTitle, onClose }) {
  if (!trailerUrl) return null;

  return (
    <div className="trailer-modal-overlay" onClick={onClose}>
      <div className="trailer-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="trailer-close-button" onClick={onClose}>×</button>
        <div className="trailer-header">
          <h2>{movieTitle} - Trailer</h2>
        </div>
        <div className="trailer-video-container">
          <iframe
            src={trailerUrl}
            title={`${movieTitle} Trailer`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="trailer-video"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default TrailerModal;

