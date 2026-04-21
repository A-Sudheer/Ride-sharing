import { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, loading }) => {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ source, destination, date });
  };

  return (
    <form className="search-bar glass-card" onSubmit={handleSubmit} id="search-form">
      <div className="search-field">
        <label className="search-label">
          <span className="search-icon">📍</span> From
        </label>
        <input
          type="text"
          className="form-input"
          placeholder="Source location"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          id="search-source"
        />
      </div>
      <div className="search-field">
        <label className="search-label">
          <span className="search-icon">📌</span> To
        </label>
        <input
          type="text"
          className="form-input"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          id="search-destination"
        />
      </div>
      <div className="search-field">
        <label className="search-label">
          <span className="search-icon">📅</span> Date
        </label>
        <input
          type="date"
          className="form-input"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          id="search-date"
        />
      </div>
      <button
        type="submit"
        className="btn btn-primary btn-lg search-btn"
        disabled={loading}
        id="search-submit"
      >
        {loading ? '⏳' : '🔍'} Search Rides
      </button>
    </form>
  );
};

export default SearchBar;
