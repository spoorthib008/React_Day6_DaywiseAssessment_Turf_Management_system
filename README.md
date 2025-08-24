# Turf Management System (React + JSON Server)

A beginner-friendly project demonstrating:
- Formik + Yup forms (Register, Login, Turf forms)
- Role-based routing (admin/user) using localStorage
- CRUD on `turfs` with a mock backend (`json-server`)
- Cart & checkout -> creates `bookings` and clears per-user cart

## Prerequisites
- Node.js (v18+) and npm
- VS Code

## Setup (one-time)
```bash
cd turf-management-system
npm install
```

## Develop
Run the frontend (Vite) and mock backend (JSON Server) together:
```bash
npm start
```
- Frontend: http://localhost:5173
- API (json-server): http://localhost:5000

## Test users
- Admin: `admin@turf.com` / `admin123`
- User:  `john@user.com` / `user123`

## Common paths
- Welcome: `/`
- Admin: `/admin`, `/admin/turfs`, `/admin/bookings`
- User:  `/user`, `/user/cart`, `/user/checkout`

## Notes
- Auth is **mocked**; do NOT use real passwords.
- Cart items are stored with a `userId` so each user has an isolated cart.
- Checkout creates a booking with an `items` snapshot and empties that user's cart.
- To reset the database, stop the app and edit `db.json` or delete items.
