import React from 'react';
import '../styles/Pagination.css';

function Pagination({ currentPage, totalPages, pageSize, totalItems, dispatch }) {
  const handleFirstPage = () => {
    dispatch({ type: 'SET_PAGE', payload: 1 });
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      dispatch({ type: 'SET_PAGE', payload: currentPage - 1 });
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      dispatch({ type: 'SET_PAGE', payload: currentPage + 1 });
    }
  };

  const handleLastPage = () => {
    dispatch({ type: 'SET_PAGE', payload: totalPages });
  };

  const handlePageSizeChange = (e) => {
    dispatch({ type: 'SET_PAGE_SIZE', payload: parseInt(e.target.value) });
  };

  return (
    <div className="pagination">
      <div className="pagination-info">
        <p>
          Sayfa {currentPage} / {totalPages} (Toplam: {totalItems} dizi)
        </p>
      </div>

      <div className="pagination-controls">
        <button
          onClick={handleFirstPage}
          disabled={currentPage === 1}
          className="nav-button"
          title="İlk sayfa"
        >
          İlk
        </button>

        <button
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
          className="nav-button"
          title="Önceki sayfa"
        >
          Geri
        </button>

        <span className="page-display">{currentPage}</span>

        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="nav-button"
          title="Sonraki sayfa"
        >
          İleri
        </button>

        <button
          onClick={handleLastPage}
          disabled={currentPage === totalPages}
          className="nav-button"
          title="Son sayfa"
        >
          Son
        </button>
      </div>

      <div className="page-size-selector">
        <label htmlFor="page-size">Sayfa başına:</label>
        <select
          id="page-size"
          value={pageSize}
          onChange={handlePageSizeChange}
          className="page-size-select"
        >
          <option value={6}>6 dizi</option>
          <option value={12}>12 dizi</option>
          <option value={18}>18 dizi</option>
        </select>
      </div>
    </div>
  );
}

export default Pagination;
