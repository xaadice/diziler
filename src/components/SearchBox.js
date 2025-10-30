import React, { useState } from 'react';
import '../styles/SearchBox.css';

function SearchBox({ state, dispatch }) {
  const [inputValue, setInputValue] = useState(state.query);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch({ type: 'SET_QUERY', payload: inputValue.trim() });
    }
  };

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="search-box">
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Dizi ara... (ör: Friends, Breaking Bad)"
          className="search-input"
        />
        <button type="submit" className="search-button">
          Ara
        </button>
      </form>
    </div>
  );
}

export default SearchBox;
