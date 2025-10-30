import React from 'react';
import SearchBox from './SearchBox';
import Filters from './Filters';
import TVList from './TVList';
import WatchlistPanel from './WatchlistPanel';
import Pagination from './Pagination';
import Footer from './Footer';
import '../styles/Home.css';

function Home({ state, dispatch, onShowDetail }) {
  const startIndex = (state.currentPage - 1) * state.pageSize;
  const endIndex = startIndex + state.pageSize;
  const currentShows = state.filteredShows.slice(startIndex, endIndex);
  const totalPages = Math.ceil(state.filteredShows.length / state.pageSize);

  return (
    <div className="home">
      <header className="header">
        <h1>Kampüs Film Kulübü</h1>
        <p>Her hafta gösterime uygun dizileri seçin</p>
      </header>

      <div className="main-content">
        <div className="left-section">
          <SearchBox state={state} dispatch={dispatch} />
          <Filters state={state} dispatch={dispatch} />

          <div className="list-container">
            <h2>Diziler</h2>
            <TVList
              shows={currentShows}
              loading={state.loading}
              error={state.error}
              dispatch={dispatch}
              watchlist={state.watchlist}
              onShowDetail={onShowDetail}
            />

            {state.filteredShows.length > 0 && (
              <Pagination
                currentPage={state.currentPage}
                totalPages={totalPages}
                pageSize={state.pageSize}
                totalItems={state.filteredShows.length}
                dispatch={dispatch}
              />
            )}
          </div>
        </div>

        <aside className="right-section">
          <WatchlistPanel
            watchlist={state.watchlist}
            dispatch={dispatch}
          />
        </aside>
      </div>

      <Footer />
    </div>
  );
}

export default Home;
