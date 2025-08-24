import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Register from './pages/Register';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ManageTurfs from './pages/ManageTurfs';
import ViewBookings from './pages/ViewBookings';
import UserDashboard from './pages/UserDashboard';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import EditTurf from './pages/EditTurf';
import ProtectedRoute from './ProtectedRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Admin */}
      <Route path="/admin" element={
        <ProtectedRoute role="admin">
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/turfs" element={
        <ProtectedRoute role="admin">
          <ManageTurfs />
        </ProtectedRoute>
      } />
      <Route path="/admin/turfs/:id/edit" element={
        <ProtectedRoute role="admin">
          <EditTurf />
        </ProtectedRoute>
      } />
      <Route path="/admin/bookings" element={
        <ProtectedRoute role="admin">
          <ViewBookings />
        </ProtectedRoute>
      } />

      {/* User */}
      <Route path="/user" element={
        <ProtectedRoute role="user">
          <UserDashboard />
        </ProtectedRoute>
      } />
      <Route path="/user/cart" element={
        <ProtectedRoute role="user">
          <Cart />
        </ProtectedRoute>
      } />
      <Route path="/user/checkout" element={
        <ProtectedRoute role="user">
          <Checkout />
        </ProtectedRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
