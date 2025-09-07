import React from 'react';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <span>{product.category}</span>
      <button onClick={() => onAdd(product._id)}>Add to Cart</button>
    </div>
  );
}
