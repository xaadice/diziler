import React from 'react';
import '../styles/Filters.css';

function Filters({ state, dispatch }) {
  const allGenres = [...new Set(
    state.shows.flatMap(show => show.genres || [])
  )].sort();

  const allLanguages = [...new Set(
    state.shows.map(show => show.language).filter(Boolean)
  )].sort();

  const handleGenreChange = (e) => {
    const newFilters = { ...state.filters, genre: e.target.value };
    dispatch({ type: 'SET_FILTERS', payload: newFilters });
  };

  const handleLanguageChange = (e) => {
    const newFilters = { ...state.filters, language: e.target.value };
    dispatch({ type: 'SET_FILTERS', payload: newFilters });
  };

  const handleRatingChange = (e) => {
    const newFilters = { ...state.filters, minRating: parseFloat(e.target.value) };
    dispatch({ type: 'SET_FILTERS', payload: newFilters });
  };

  const handleClearFilters = () => {
    dispatch({
      type: 'SET_FILTERS',
      payload: { genre: '', language: '', minRating: 0 }
    });
  };

  return (
    <div className="filters">
      <h3>Filtreler</h3>

      <div className="filter-group">
        <label htmlFor="genre-select">Tür:</label>
        <select
          id="genre-select"
          value={state.filters.genre}
          onChange={handleGenreChange}
          className="filter-select"
        >
          <option value="">Tümü</option>
          {allGenres.map(genre => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="language-select">Dil:</label>
        <select
          id="language-select"
          value={state.filters.language}
          onChange={handleLanguageChange}
          className="filter-select"
        >
          <option value="">Tümü</option>
          {allLanguages.map(lang => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="rating-select">Min Puan:</label>
        <select
          id="rating-select"
          value={state.filters.minRating}
          onChange={handleRatingChange}
          className="filter-select"
        >
          <option value={0}>Tümü</option>
          <option value={6}>6.0+</option>
          <option value={7}>7.0+</option>
          <option value={8}>8.0+</option>
          <option value={9}>9.0+</option>
        </select>
      </div>

      <button onClick={handleClearFilters} className="clear-button">
        Filtreleri Temizle
      </button>
    </div>
  );
}

export default Filters;
