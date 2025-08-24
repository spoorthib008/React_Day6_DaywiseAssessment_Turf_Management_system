import React, { useEffect, useState } from 'react';
import UserNavbar from '../components/UserNavbar';
import TurfCard from '../components/TurfCard';
import { fetchTurfs, addToCart } from '../services/ApiService';

export default function UserDashboard() {
  const [turfs, setTurfs] = useState([]);

  useEffect(() => {
    fetchTurfs().then(({data}) => setTurfs(data));
  }, []);

  const handleAdd = async (turf) => {
    const user = JSON.parse(localStorage.getItem('user'));
    await addToCart({ userId: user.id, turfId: turf.id, title: turf.title, price: turf.price, quantity: 1 });
    alert('Added to cart');
  };

  return (
    <div className="container">
      <UserNavbar />
      <h3 className="mb-3">Browse Turfs</h3>
      <div className="row g-3">
        {turfs.map(t => (
          <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={t.id}>
            <TurfCard turf={t} onAdd={handleAdd} />
          </div>
        ))}
      </div>
    </div>
  );
}
