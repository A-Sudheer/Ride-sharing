import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import API from '../utils/api';
import './Profile.css';

const Profile = () => {
  const { user, updateUser, isDriver } = useAuth();
  const { addToast } = useToast();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', bio: '' });
  const [vehicles, setVehicles] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) setFormData({ name: user.name, phone: user.phone, bio: user.bio || '' });
    if (isDriver) fetchVehicles();
  }, [user]);

  const fetchVehicles = async () => {
    try {
      const res = await API.get('/vehicles/my');
      setVehicles(res.data.vehicles || []);
    } catch (err) { console.error(err); }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await API.put('/auth/me', formData);
      updateUser(res.data.user);
      addToast('Profile updated!', 'success');
      setEditing(false);
    } catch (err) { addToast(err.message || 'Update failed', 'error'); }
    finally { setSaving(false); }
  };

  const handleDeleteVehicle = async (id) => {
    if (!window.confirm('Delete this vehicle?')) return;
    try {
      await API.delete(`/vehicles/${id}`);
      setVehicles(vehicles.filter(v => v._id !== id));
      addToast('Vehicle removed', 'success');
    } catch (err) { addToast(err.message || 'Failed', 'error'); }
  };

  const icons = { car: '🚗', bike: '🏍️', auto: '🛺', van: '🚐', bus: '🚌' };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '700px' }}>
        <h1 className="section-title animate-fade-in-up">👤 My Profile</h1>

        <div className="profile-card glass-card animate-fade-in-up">
          <div className="profile-header">
            <div className="profile-avatar">{user?.name?.charAt(0)?.toUpperCase()}</div>
            <div>
              <h2 className="profile-name">{user?.name}</h2>
              <span className={`badge badge-${user?.role}`}>{user?.role}</span>
            </div>
            <button className="btn btn-secondary btn-sm" style={{ marginLeft: 'auto' }}
              onClick={() => setEditing(!editing)}>
              {editing ? '✕ Cancel' : '✏️ Edit'}
            </button>
          </div>

          {editing ? (
            <div className="profile-edit">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input className="form-input" value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Bio</label>
                <input className="form-input" placeholder="Tell us about yourself"
                  value={formData.bio} onChange={e => setFormData({ ...formData, bio: e.target.value })} />
              </div>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? '⏳ Saving...' : '💾 Save Changes'}
              </button>
            </div>
          ) : (
            <div className="profile-info">
              <div className="profile-row"><span className="profile-label">📧 Email</span><span>{user?.email}</span></div>
              <div className="profile-row"><span className="profile-label">📞 Phone</span><span>{user?.phone}</span></div>
              <div className="profile-row"><span className="profile-label">🏷️ Role</span><span style={{ textTransform: 'capitalize' }}>{user?.role}</span></div>
              {user?.bio && <div className="profile-row"><span className="profile-label">📝 Bio</span><span>{user.bio}</span></div>}
              <div className="profile-row"><span className="profile-label">📅 Joined</span><span>{new Date(user?.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span></div>
            </div>
          )}
        </div>

        {isDriver && (
          <div className="profile-vehicles animate-fade-in-up">
            <h2 className="section-title" style={{ fontSize: 'var(--font-size-xl)' }}>🚘 My Vehicles</h2>
            {vehicles.length === 0 ? (
              <div className="empty-state"><p>No vehicles added yet</p></div>
            ) : (
              <div className="vehicle-list">
                {vehicles.map(v => (
                  <div key={v._id} className="vehicle-item glass-card">
                    <div className="vehicle-icon">{icons[v.type] || '🚗'}</div>
                    <div className="vehicle-info">
                      <div className="vehicle-model">{v.model}</div>
                      <div className="vehicle-meta">{v.type} • {v.licensePlate} • {v.capacity} seats{v.color ? ` • ${v.color}` : ''}</div>
                    </div>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDeleteVehicle(v._id)}>🗑️</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
