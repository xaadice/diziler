import React, { useReducer, useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import Home from './components/Home';
import ShowDetail from './components/ShowDetail';

// State reducer
const initialState = {
  shows: [],
  filteredShows: [],
  loading: false,
  error: null,
  query: 'friends',
  filters: {
    genre: '',
    language: '',
    minRating: 0
  },
  watchlist: [],
  currentPage: 1,
  pageSize: 6
};

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        loading: false,
        shows: action.payload,
        filteredShows: action.payload,
        currentPage: 1
      };
    case 'FETCH_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'SET_QUERY':
      return { ...state, query: action.payload, currentPage: 1 };
    case 'SET_FILTERS':
      return { ...state, filters: action.payload, currentPage: 1 };
    case 'SET_WATCHLIST':
      return { ...state, watchlist: action.payload };
    case 'SET_PAGE_SIZE':
      return { ...state, pageSize: action.payload, currentPage: 1 };
    case 'ADD_WATCHLIST':
      return {
        ...state,
        watchlist: [...state.watchlist, action.payload]
      };
    case 'REMOVE_WATCHLIST':
      return {
        ...state,
        watchlist: state.watchlist.filter(item => item.id !== action.payload)
      };
    case 'CLEAR_WATCHLIST':
      return { ...state, watchlist: [] };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'APPLY_FILTERS':
      return { ...state, filteredShows: action.payload, currentPage: 1 };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [currentDetailId, setCurrentDetailId] = useState(null);

  // Fetch shows effect
  useEffect(() => {
    const fetchShows = async () => {
      dispatch({ type: 'FETCH_INIT' });
      try {
        const response = await axios.get(
          `https://api.tvmaze.com/search/shows?q=${state.query}`
        );
        const showsData = response.data.map(item => item.show);
        dispatch({ type: 'FETCH_SUCCESS', payload: showsData });
      } catch (error) {
        dispatch({ type: 'FETCH_FAILURE', payload: error.message });
      }
    };

    fetchShows();
  }, [state.query]);

  // Apply filters effect
  useEffect(() => {
    let filtered = state.shows;

    if (state.filters.genre) {
      filtered = filtered.filter(show =>
        show.genres && show.genres.includes(state.filters.genre)
      );
    }

    if (state.filters.language) {
      filtered = filtered.filter(show =>
        show.language === state.filters.language
      );
    }

    if (state.filters.minRating > 0) {
      filtered = filtered.filter(show =>
        show.rating && show.rating.average >= state.filters.minRating
      );
    }

    dispatch({ type: 'APPLY_FILTERS', payload: filtered });
  }, [state.filters, state.shows]);

  if (currentDetailId) {
    return (
      <ShowDetail
        showId={currentDetailId}
        onBack={() => setCurrentDetailId(null)}
      />
    );
  }

  return (
    <div className="App">
      <Home
        state={state}
        dispatch={dispatch}
        onShowDetail={setCurrentDetailId}
      />
    </div>
  );
}

export default App;
