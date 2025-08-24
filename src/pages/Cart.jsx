import React, { useEffect, useState } from 'react';
import UserNavbar from '../components/UserNavbar';
import { fetchCart, updateCartItem, deleteCartItem } from '../services/ApiService';

export default function Cart() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [items, setItems] = useState([]);

  const load = async () => {
    const { data } = await fetchCart(user.id);
    setItems(data);
  };

  useEffect(() => { load(); }, []);

  const inc = async (item) => {
    await updateCartItem(item.id, { ...item, quantity: item.quantity + 1 });
    load();
  };
  const dec = async (item) => {
    if (item.quantity <= 1) return;
    await updateCartItem(item.id, { ...item, quantity: item.quantity - 1 });
    load();
  };
  const remove = async (id) => {
    await deleteCartItem(id);
    load();
  };

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="container">
      <UserNavbar />
      <h3>Cart</h3>
      <div className="table-responsive">
        <table className="table">
          <thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead>
          <tbody>
            {items.map(i => (
              <tr key={i.id}>
                <td>{i.title}</td>
                <td>₹{i.price}</td>
                <td className="d-flex gap-2 align-items-center">
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => dec(i)}>-</button>
                  <span>{i.quantity}</span>
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => inc(i)}>+</button>
                </td>
                <td>₹{i.price * i.quantity}</td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={() => remove(i.id)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="d-flex justify-content-end">
        <h5>Total: ₹{total}</h5>
      </div>
    </div>
  );
}
