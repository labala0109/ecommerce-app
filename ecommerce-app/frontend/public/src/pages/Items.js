import React, { useEffect, useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Items() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    priceMin: '',
    priceMax: ''
  });

  const navigate = useNavigate();

  // Fetch items with filters
  const fetchItems = async () => {
    try {
      const res = await API.get('/items', {
        params: {
          category: filters.category,
          priceMin: filters.priceMin,
          priceMax: filters.priceMax
        }
      });
      setItems(res.data);
    } catch (err) {
      console.error('Error fetching items:', err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [filters]);

  // Add item to cart
  const handleAddToCart = async (itemId) => {
    try {
      await API.post('/cart/add', { itemId });
      alert('Item added to cart!');
    } catch (err) {
      alert('Please login to add items to cart.');
      navigate('/login');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>🛍️ Product Listing</h2>

      {/* Filters */}
      <div style={{ marginBottom: '20px' }}>
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="books">Books</option>
          <option value="fashion">Fashion</option>
        </select>

        <input
          type="number"
          placeholder="Min Price"
          value={filters.priceMin}
          onChange={(e) => setFilters({ ...filters, priceMin: e.target.value })}
          style={{ marginLeft: '10px' }}
        />

        <input
          type="number"
          placeholder="Max Price"
          value={filters.priceMax}
          onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
          style={{ marginLeft: '10px' }}
        />
      </div>

      {/* Item Cards */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {items.map((item) => (
          <div
            key={item._id}
            style={{
              border: '1px solid #ccc',
              padding: '10px',
              width: '200px',
              borderRadius: '8px'
            }}
          >
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <p style={{ fontSize: '0.9em', color: '#555' }}>{item.category}</p>
            <button onClick={() => handleAddToCart(item._id)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
