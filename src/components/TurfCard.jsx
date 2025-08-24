import React from 'react';

export default function TurfCard({ turf, onAdd }) {
  return (
    <div className="card turf-card h-100">
      {turf.image && <img src={turf.image} alt={turf.title} className="turf-img" />}
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title mb-0">{turf.title}</h5>
          <span className="badge badge-loc">{turf.location}</span>
        </div>
        <p className="card-text flex-grow-1">{turf.description}</p>
        <div className="mt-2 d-flex justify-content-between align-items-center">
          <span className="price-tag">₹{turf.price}</span>
          {onAdd && <button className="btn btn-primary btn-sm" onClick={() => onAdd(turf)}>Add to Cart</button>}
        </div>
      </div>
    </div>
  );
}
