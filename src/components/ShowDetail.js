import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/ShowDetail.css';

function ShowDetail({ showId, onBack }) {
  const [show, setShow] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch show details
        const showResponse = await axios.get(
          `https://api.tvmaze.com/shows/${showId}`
        );
        setShow(showResponse.data);

        // Fetch episodes
        const episodesResponse = await axios.get(
          `https://api.tvmaze.com/shows/${showId}/episodes`
        );
        setEpisodes(episodesResponse.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [showId]);

  if (loading) {
    return (
      <div className="show-detail loading">
        <div className="spinner"></div>
        <p>Yükleniyor...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="show-detail error">
        <h2>Hata Oluştu</h2>
        <p>{error}</p>
        <button onClick={onBack} className="back-button">
          Geri Dön
        </button>
      </div>
    );
  }

  if (!show) {
    return (
      <div className="show-detail not-found">
        <h2>Dizi Bulunamadı</h2>
        <button onClick={onBack} className="back-button">
          Geri Dön
        </button>
      </div>
    );
  }

  return (
    <div className="show-detail">
      <button onClick={onBack} className="back-button">
        ← Geri Dön
      </button>

      <div className="detail-container">
        <div className="detail-image">
          {show.image ? (
            <img src={show.image.original} alt={show.name} />
          ) : (
            <div className="no-image">Resim Yok</div>
          )}
        </div>

        <div className="detail-info">
          <h1>{show.name}</h1>

          <div className="detail-meta">
            {show.genres && show.genres.length > 0 && (
              <p>
                <strong>Türler:</strong> {show.genres.join(', ')}
              </p>
            )}

            {show.language && (
              <p>
                <strong>Dil:</strong> {show.language}
              </p>
            )}

            {show.rating && show.rating.average && (
              <p>
                <strong>Puan:</strong> {show.rating.average}/10
              </p>
            )}

            {show.status && (
              <p>
                <strong>Durum:</strong> {show.status}
              </p>
            )}

            {show.premiered && (
              <p>
                <strong>Başlama Tarihi:</strong> {show.premiered}
              </p>
            )}

            {show.network && (
              <p>
                <strong>Ağ:</strong> {show.network.name}
              </p>
            )}
          </div>

          {show.summary && (
            <div className="detail-summary">
              <h3>Özet</h3>
              <div
                dangerouslySetInnerHTML={{
                  __html: show.summary
                }}
              />
            </div>
          )}
        </div>
      </div>

      <div className="episodes-section">
        <h2>Bölümler ({episodes.length})</h2>

        {episodes.length === 0 ? (
          <p className="no-episodes">Bölüm bilgisi bulunamadı</p>
        ) : (
          <div className="episodes-list">
            {episodes.map((episode, index) => (
              <div key={episode.id} className="episode-item">
                <div className="episode-number">
                  {episode.season}x{String(episode.number).padStart(2, '0')}
                </div>
                <div className="episode-info">
                  <h4>{episode.name}</h4>
                  {episode.summary && (
                    <p>{episode.summary.replace(/<[^>]*>/g, '').substring(0, 200)}...</p>
                  )}
                  {episode.airdate && (
                    <p className="episode-date">
                      <strong>Yayın Tarihi:</strong> {episode.airdate}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ShowDetail;
