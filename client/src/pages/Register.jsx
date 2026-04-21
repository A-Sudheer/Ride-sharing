import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '', phone: '', role: 'passenger'
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email) errs.email = 'Email is required';
    if (!formData.password || formData.password.length < 6) errs.password = 'Min 6 characters';
    if (formData.password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!/^[0-9]{10}$/.test(formData.phone)) errs.phone = 'Enter valid 10-digit number';
    return errs;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const { confirmPassword, ...data } = formData;
      await register(data);
      addToast('Account created! Welcome 🎉', 'success');
      navigate('/dashboard');
    } catch (error) {
      addToast(error.message || 'Registration failed', 'error');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-effects">
        <div className="auth-orb auth-orb-1"></div>
        <div className="auth-orb auth-orb-2"></div>
      </div>
      <div className="auth-container">
        <div className="auth-card glass-card animate-fade-in-up" id="register-card">
          <div className="auth-header">
            <div className="auth-icon">🚗</div>
            <h1 className="auth-title">Create Account</h1>
            <p className="auth-subtitle">Join the ride-sharing community</p>
          </div>
          <form onSubmit={handleSubmit} className="auth-form" id="register-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" className={`form-input ${errors.name ? 'input-error' : ''}`}
                placeholder="John Doe" value={formData.name} onChange={handleChange} id="register-name" />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" name="email" className={`form-input ${errors.email ? 'input-error' : ''}`}
                placeholder="you@example.com" value={formData.email} onChange={handleChange} id="register-email" />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input type="tel" name="phone" className={`form-input ${errors.phone ? 'input-error' : ''}`}
                placeholder="10-digit number" value={formData.phone} onChange={handleChange} id="register-phone" />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">I want to</label>
              <div className="role-toggle" id="role-toggle">
                <button type="button" className={`role-btn ${formData.role === 'passenger' ? 'active' : ''}`}
                  onClick={() => setFormData({ ...formData, role: 'passenger' })}>🧑 Passenger</button>
                <button type="button" className={`role-btn ${formData.role === 'driver' ? 'active' : ''}`}
                  onClick={() => setFormData({ ...formData, role: 'driver' })}>🚗 Driver</button>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Password</label>
                <input type="password" name="password" className={`form-input ${errors.password ? 'input-error' : ''}`}
                  placeholder="Min 6 chars" value={formData.password} onChange={handleChange} id="register-password" />
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Confirm</label>
                <input type="password" name="confirmPassword" className={`form-input ${errors.confirmPassword ? 'input-error' : ''}`}
                  placeholder="Re-enter" value={formData.confirmPassword} onChange={handleChange} id="register-confirm" />
                {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading} id="register-submit">
              {loading ? '⏳ Creating...' : '→ Create Account'}
            </button>
          </form>
          <div className="auth-footer">
            <p>Already have an account? <Link to="/login">Sign in</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
