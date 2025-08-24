import React, { useEffect, useState } from 'react';
import UserNavbar from '../components/UserNavbar';
import { fetchCart, createBooking, clearCartForUser } from '../services/ApiService';

export default function Checkout() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [items, setItems] = useState([]);

  const load = async () => {
    const { data } = await fetchCart(user.id);
    setItems(data);
  };
  useEffect(() => { load(); }, []);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const submit = async () => {
    if (items.length === 0) return alert('Cart is empty');
    await createBooking({
      userId: user.id,
      user: { id: user.id, name: user.name, email: user.email },
      items,
      total,
      createdAt: new Date().toLocaleString()
    });
    await clearCartForUser(user.id);
    alert('Booking completed!');
    setItems([]);
  };

  return (
    <div className="container">
      <UserNavbar />
      <h3 className="mb-3">Checkout</h3>
      <ul className="list-group mb-3">
        {items.map(i => (
          <li key={i.id} className="list-group-item d-flex justify-content-between align-items-center">
            <span>{i.title} × {i.quantity}</span>
            <span>₹{i.price * i.quantity}</span>
          </li>
        ))}
        <li className="list-group-item d-flex justify-content-between">
          <strong>Total</strong>
          <strong>₹{total}</strong>
        </li>
      </ul>
      <button className="btn btn-success" onClick={submit}>Place Booking</button>
    </div>
  );
}
