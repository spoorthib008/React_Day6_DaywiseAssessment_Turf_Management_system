import React from 'react';
import { Link } from 'react-router-dom';

export default function Welcome() {
  return (
    <div className="container py-5">
      <div className="hero text-center">
        <h1 className="mb-3">Welcome to Turf Management System</h1>
        <p className="lead mb-4">Discover, book, and manage sports venues across the city in minutes.</p>
        <div className="d-flex gap-3 justify-content-center">
          <Link to="/login" className="btn btn-primary btn-lg">Login</Link>
          <Link to="/register" className="btn btn-outline-secondary btn-lg">Register</Link>
        </div>
      </div>
      <p className="text-center mt-4 footer-muted">Demo app • React + JSON Server • Formik + Yup</p>
    </div>
  );
}
