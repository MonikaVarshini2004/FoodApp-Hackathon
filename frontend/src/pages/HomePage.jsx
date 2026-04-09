import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';

export default function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const { data } = await api.get('/api/restaurants');
        setRestaurants(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load restaurants.');
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  if (loading) return <div className="loading-spinner">Loading amazing food...</div>;
  if (error) return <div className="container"><div className="error-message">{error}</div></div>;

  return (
    <div className="container">
      <h1 className="page-title">Discover Restaurants</h1>
      <p className="page-subtitle">Find the best food near you and order with ease.</p>
      
      {restaurants.length === 0 ? (
        <p>No restaurants found. Please add some to the database.</p>
      ) : (
        <div className="card-grid">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="card restaurant-card">
              <div className="restaurant-card-img">
                <img 
                  src={`https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80`} 
                  alt={restaurant.name} 
                  onError={(e) => {
                     e.target.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80';
                  }}
                />
              </div>
              <div className="restaurant-card-content">
                <h3>{restaurant.name}</h3>
                <p className="restaurant-address">{restaurant.address}</p>
                <div className="restaurant-meta">
                  <span className="rating">★ 4.8</span>
                  <span className="tag">Fast Delivery</span>
                </div>
                <Link to={`/restaurant/${restaurant.id}`} className="btn btn-primary w-100">
                  View Menu
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
