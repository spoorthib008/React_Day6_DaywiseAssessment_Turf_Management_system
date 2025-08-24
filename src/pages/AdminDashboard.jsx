import React from 'react';
import AdminNavbar from '../components/AdminNavbar';

export default function AdminDashboard() {
  return (
    <div className="container">
      <AdminNavbar />
      <div className="p-3">
        <h3>Admin Dashboard</h3>
        <p className="text-muted">Use the navigation to manage turfs and view bookings.</p>
      </div>
    </div>
  );
}
