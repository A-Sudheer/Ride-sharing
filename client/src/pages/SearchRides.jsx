import { useState, useEffect } from 'react';
import API from '../utils/api';
import SearchBar from '../components/SearchBar';
import RideCard from '../components/RideCard';
import LoadingSpinner from '../components/LoadingSpinner';
import './SearchRides.css';

const SearchRides = () => {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    loadAllRides();
  }, []);

  const loadAllRides = async () => {
    setLoading(true);
    try {
      const res = await API.get('/rides/search');
      setRides(res.data.rides || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async ({ source, destination, date }) => {
    setLoading(true);
    setSearched(true);
    try {
      const params = new URLSearchParams();
      if (source) params.append('source', source);
      if (destination) params.append('destination', destination);
      if (date) params.append('date', date);
      const res = await API.get(`/rides/search?${params.toString()}`);
      setRides(res.data.rides || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="search-header animate-fade-in-up">
          <h1 className="section-title">🔍 Find Your Ride</h1>
          <p className="section-subtitle">Search available rides by route and date</p>
        </div>
        <div className="animate-fade-in-up">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>
        <div className="search-results">
          {loading ? (
            <LoadingSpinner text="Searching rides..." />
          ) : rides.length === 0 ? (
            <div className="empty-state animate-fade-in">
              <div className="empty-icon">🛣️</div>
              <h3>{searched ? 'No rides found' : 'Browse available rides'}</h3>
              <p>{searched ? 'Try different search criteria' : 'Use the search bar above to find rides'}</p>
            </div>
          ) : (
            <>
              <p className="results-count">{rides.length} ride(s) found</p>
              <div className="rides-grid stagger-children">
                {rides.map(ride => (
                  <RideCard key={ride._id} ride={ride} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchRides;
