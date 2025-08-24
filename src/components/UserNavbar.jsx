import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../services/ApiService';

export default function UserNavbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/user">Turf</Link>
        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/user">Browse Turfs</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/user/cart">Cart</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/user/checkout">Checkout</Link></li>
          </ul>
          <button className="btn btn-outline-dark" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}
