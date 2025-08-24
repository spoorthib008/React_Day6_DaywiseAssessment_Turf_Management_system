import React, { useEffect, useState } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import { fetchBookings } from '../services/ApiService';

export default function ViewBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings().then(({data}) => setBookings(data));
  }, []);

  return (
    <div className="container">
      <AdminNavbar />
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">All Bookings</h5>
          <div className="table-responsive">
            <table className="table table-striped">
              <thead><tr><th>#</th><th>User</th><th>Total Items</th><th>Total Amount</th><th>Created</th></tr></thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id}>
                    <td>{b.id}</td>
                    <td>{b.user?.name || `User#${b.userId}`}</td>
                    <td>{b.items?.length || 0}</td>
                    <td>₹{b.total || 0}</td>
                    <td>{b.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
