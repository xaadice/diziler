import React from 'react';
import '../styles/WatchlistPanel.css';

function WatchlistPanel({ watchlist, dispatch }) {
  const handleRemove = (showId) => {
    dispatch({ type: 'REMOVE_WATCHLIST', payload: showId });
  };

  const handleClear = () => {
    if (window.confirm('Tüm öğeler silinecek. Emin misiniz?')) {
      dispatch({ type: 'CLEAR_WATCHLIST' });
    }
  };

  return (
    <div className="watchlist-panel">
      <h2>Gösterime Girecekler</h2>
      <p className="watchlist-count">
        {watchlist.length} dizi seçildi
      </p>

      <div className="watchlist-items">
        {watchlist.length === 0 ? (
          <div className="empty-watchlist">
            <p>Henüz hiç dizi seçilmedi</p>
          </div>
        ) : (
          <ul>
            {watchlist.map(show => (
              <li key={show.id} className="watchlist-item">
                <div className="item-info">
                  <h4>{show.name}</h4>
                  {show.rating && show.rating.average && (
                    <p className="item-rating">
                      Puan: {show.rating.average}/10
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleRemove(show.id)}
                  className="remove-item-button"
                  title="Sil"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {watchlist.length > 0 && (
        <button onClick={handleClear} className="clear-watchlist-button">
          Hepsini Temizle
        </button>
      )}
    </div>
  );
}

export default WatchlistPanel;
