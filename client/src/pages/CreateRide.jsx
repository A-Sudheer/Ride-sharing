import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import API from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import './CreateRide.css';

const CreateRide = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [formData, setFormData] = useState({
    vehicle: '', source: '', destination: '', departureTime: '',
    pricePerSeat: '', availableSeats: '', notes: '', recurring: false
  });
  const [vehicleForm, setVehicleForm] = useState({
    type: 'car', model: '', licensePlate: '', capacity: '', color: ''
  });

  useEffect(() => { fetchVehicles(); }, []);

  const fetchVehicles = async () => {
    try {
      const res = await API.get('/vehicles/my');
      setVehicles(res.data.vehicles || []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: val });
  };

  const handleAddVehicle = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/vehicles', { ...vehicleForm, capacity: Number(vehicleForm.capacity) });
      setVehicles([res.data.vehicle, ...vehicles]);
      setFormData({ ...formData, vehicle: res.data.vehicle._id });
      setShowVehicleForm(false);
      setVehicleForm({ type: 'car', model: '', licensePlate: '', capacity: '', color: '' });
      addToast('Vehicle added!', 'success');
    } catch (err) { addToast(err.message || 'Failed to add vehicle', 'error'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.vehicle) { addToast('Please select a vehicle', 'error'); return; }
    setSubmitting(true);
    try {
      const data = { ...formData, pricePerSeat: Number(formData.pricePerSeat) };
      if (formData.availableSeats) data.availableSeats = Number(formData.availableSeats);
      const res = await API.post('/rides', data);
      addToast('Ride created successfully! 🎉', 'success');
      navigate(`/ride/${res.data.ride._id}`);
    } catch (err) { addToast(err.message || 'Failed to create ride', 'error'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="create-ride-page animate-fade-in-up">
          <h1 className="section-title">➕ Create a Ride</h1>
          <p className="section-subtitle">Share your journey and earn from empty seats</p>

          <form onSubmit={handleSubmit} className="create-ride-form glass-card" id="create-ride-form">
            <div className="form-group">
              <label className="form-label">Select Vehicle</label>
              {vehicles.length > 0 ? (
                <select name="vehicle" className="form-select" value={formData.vehicle} onChange={handleChange} id="vehicle-select">
                  <option value="">-- Choose vehicle --</option>
                  {vehicles.map(v => (
                    <option key={v._id} value={v._id}>{v.type} - {v.model} ({v.licensePlate}) - {v.capacity} seats</option>
                  ))}
                </select>
              ) : (
                <p className="text-muted" style={{fontSize:'var(--font-size-sm)'}}>No vehicles yet. Add one below.</p>
              )}
              <button type="button" className="btn btn-secondary btn-sm" style={{marginTop:'var(--space-sm)'}}
                onClick={() => setShowVehicleForm(!showVehicleForm)}>
                {showVehicleForm ? '✕ Cancel' : '➕ Add Vehicle'}
              </button>
            </div>

            {showVehicleForm && (
              <div className="vehicle-form-inline">
                <h4>Add New Vehicle</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Type</label>
                    <select className="form-select" value={vehicleForm.type}
                      onChange={e => setVehicleForm({...vehicleForm, type: e.target.value})}>
                      <option value="car">Car</option>
                      <option value="bike">Bike</option>
                      <option value="auto">Auto</option>
                      <option value="van">Van</option>
                      <option value="bus">Bus</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Model</label>
                    <input className="form-input" placeholder="e.g. Swift Dzire" value={vehicleForm.model}
                      onChange={e => setVehicleForm({...vehicleForm, model: e.target.value})} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">License Plate</label>
                    <input className="form-input" placeholder="e.g. MH12AB1234" value={vehicleForm.licensePlate}
                      onChange={e => setVehicleForm({...vehicleForm, licensePlate: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Capacity</label>
                    <input className="form-input" type="number" min="1" max="50" placeholder="Seats" value={vehicleForm.capacity}
                      onChange={e => setVehicleForm({...vehicleForm, capacity: e.target.value})} />
                  </div>
                </div>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleAddVehicle}>Save Vehicle</button>
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">📍 From (Source)</label>
                <input name="source" className="form-input" placeholder="e.g. Pune Station" value={formData.source} onChange={handleChange} required id="ride-source" />
              </div>
              <div className="form-group">
                <label className="form-label">📌 To (Destination)</label>
                <input name="destination" className="form-input" placeholder="e.g. Lonavala" value={formData.destination} onChange={handleChange} required id="ride-dest" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">📅 Departure</label>
                <input name="departureTime" type="datetime-local" className="form-input" value={formData.departureTime} onChange={handleChange} required id="ride-time" />
              </div>
              <div className="form-group">
                <label className="form-label">💰 Price/Seat (₹)</label>
                <input name="pricePerSeat" type="number" min="0" className="form-input" placeholder="e.g. 150" value={formData.pricePerSeat} onChange={handleChange} required id="ride-price" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">💺 Available Seats (optional)</label>
                <input name="availableSeats" type="number" min="1" className="form-input" placeholder="Defaults to vehicle capacity" value={formData.availableSeats} onChange={handleChange} />
              </div>
              <div className="form-group" style={{display:'flex', alignItems:'flex-end'}}>
                <label className="checkbox-label">
                  <input type="checkbox" name="recurring" checked={formData.recurring} onChange={handleChange} />
                  <span>🔄 Recurring daily ride</span>
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">📝 Notes (optional)</label>
              <input name="notes" className="form-input" placeholder="Any additional info for passengers" value={formData.notes} onChange={handleChange} />
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={submitting} id="create-ride-submit">
              {submitting ? '⏳ Creating...' : '🚗 Publish Ride'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateRide;
