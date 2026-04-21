import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span>🚗</span> Ride<span className="brand-accent">Share</span>
            </Link>
            <p className="footer-desc">
              Community-driven ride sharing for rural and semi-urban areas. 
              Affordable, reliable, sustainable.
            </p>
          </div>
          <div className="footer-links">
            <h4>Platform</h4>
            <Link to="/search">Find Rides</Link>
            <Link to="/register">Become a Driver</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
          <div className="footer-links">
            <h4>Support</h4>
            <a href="#!">Help Center</a>
            <a href="#!">Safety</a>
            <a href="#!">Terms of Service</a>
          </div>
          <div className="footer-links">
            <h4>Connect</h4>
            <a href="#!">About Us</a>
            <a href="#!">Contact</a>
            <a href="#!">Community</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} RideShare. All rights reserved.</p>
          <p>Made with 💚 for rural communities</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
