import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../services/ApiService';

export default function AdminNavbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/admin">Admin</Link>
        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/admin">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/admin/turfs">Manage Turfs</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/admin/bookings">View Bookings</Link></li>
          </ul>
          <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}
