import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' }
});

// Auth helpers
export function getCurrentUser() {
  const raw = localStorage.getItem('user');
  return raw ? JSON.parse(raw) : null;
}
export function isLoggedIn() {
  return !!getCurrentUser();
}
export function logout() {
  localStorage.removeItem('user');
}

// Users
export const fetchUsers = () => api.get('/users');
export const createUser = (payload) => api.post('/users', payload);
export const findUserByEmail = (email) => api.get(`/users?email=${encodeURIComponent(email)}`);

// Turfs
export const fetchTurfs = () => api.get('/turfs');
export const fetchTurf = (id) => api.get(`/turfs/${id}`);
export const createTurf = (payload) => api.post('/turfs', payload);
export const updateTurf = (id, payload) => api.put(`/turfs/${id}`, payload);
export const deleteTurf = (id) => api.delete(`/turfs/${id}`);

// Cart (scoped by userId)
export const fetchCart = (userId) => api.get(`/cart?userId=${userId}`);
export const addToCart = (payload) => api.post('/cart', payload);
export const updateCartItem = (id, payload) => api.put(`/cart/${id}`, payload);
export const deleteCartItem = (id) => api.delete(`/cart/${id}`);
export const clearCartForUser = async (userId) => {
  const { data } = await fetchCart(userId);
  await Promise.all(data.map(item => deleteCartItem(item.id)));
};

// Bookings
export const createBooking = (payload) => api.post('/bookings', payload);
export const fetchBookings = () => api.get('/bookings');
export const fetchBookingsByUser = (userId) => api.get(`/bookings?userId=${userId}`);
