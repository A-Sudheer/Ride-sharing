import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/Toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SearchRides from './pages/SearchRides';
import RideDetails from './pages/RideDetails';
import CreateRide from './pages/CreateRide';
import MyRides from './pages/MyRides';
import BookingHistory from './pages/BookingHistory';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/search" element={<SearchRides />} />
            <Route path="/ride/:id" element={<RideDetails />} />
            <Route path="/dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
            <Route path="/create-ride" element={
              <ProtectedRoute roles={['driver']}><CreateRide /></ProtectedRoute>
            } />
            <Route path="/my-rides" element={
              <ProtectedRoute roles={['driver']}><MyRides /></ProtectedRoute>
            } />
            <Route path="/bookings" element={
              <ProtectedRoute><BookingHistory /></ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute><Profile /></ProtectedRoute>
            } />
          </Routes>
          <Footer />
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
