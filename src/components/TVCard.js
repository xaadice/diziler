import React from 'react';
import '../styles/TVCard.css';

function TVCard({ show, dispatch, isInWatchlist, onShowDetail }) {
  const handleAddToWatchlist = () => {
    dispatch({ type: 'ADD_WATCHLIST', payload: show });
  };

  const handleRemoveFromWatchlist = () => {
    dispatch({ type: 'REMOVE_WATCHLIST', payload: show.id });
  };

  const handleDetailClick = () => {
    onShowDetail(show.id);
  };

  return (
    <div className="tv-card">
      <div className="card-image">
        {show.image ? (
          <img src={show.image.medium} alt={show.name} />
        ) : (
          <div className="no-image">Resim Yok</div>
        )}
      </div>

      <div className="card-content">
        <h3 className="card-title">{show.name}</h3>

        <div className="card-meta">
          {show.genres && show.genres.length > 0 && (
            <p className="genres">
              <strong>Tür:</strong> {show.genres.join(', ')}
            </p>
          )}

          {show.language && (
            <p className="language">
              <strong>Dil:</strong> {show.language}
            </p>
          )}

          {show.rating && show.rating.average && (
            <p className="rating">
              <strong>Puan:</strong> {show.rating.average}/10
            </p>
          )}
        </div>

        {show.summary && (
          <p className="summary">
            {show.summary.replace(/<[^>]*>/g, '').substring(0, 150)}...
          </p>
        )}

        <div className="card-actions">
          <button
            onClick={handleDetailClick}
            className="detail-button"
          >
            Detay
          </button>

          {isInWatchlist ? (
            <button
              onClick={handleRemoveFromWatchlist}
              className="watchlist-button remove"
            >
              Listeden Çıkar
            </button>
          ) : (
            <button
              onClick={handleAddToWatchlist}
              className="watchlist-button add"
            >
              Kısa Listeye Ekle
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TVCard;
