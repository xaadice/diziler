import React from 'react';
import TVCard from './TVCard';
import '../styles/TVList.css';

function TVList({ shows, loading, error, dispatch, watchlist, onShowDetail }) {
  // Loading state
  if (loading) {
    return (
      <div className="tv-list loading">
        <div className="spinner"></div>
        <p>Yükleniyor...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="tv-list error">
        <div className="error-message">
          <h3>Hata Oluştu</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-button">
            Tekrar Dene
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (shows.length === 0) {
    return (
      <div className="tv-list empty">
        <div className="empty-message">
          <h3>Sonuç Bulunamadı</h3>
          <p>Aradığınız dizi için sonuç yok. Farklı bir arama terimi deneyin.</p>
        </div>
      </div>
    );
  }

  // List with content
  return (
    <div className="tv-list">
      {shows.map(show => (
        <TVCard
          key={show.id}
          show={show}
          dispatch={dispatch}
          isInWatchlist={watchlist.some(item => item.id === show.id)}
          onShowDetail={onShowDetail}
        />
      ))}
    </div>
  );
}

export default TVList;
