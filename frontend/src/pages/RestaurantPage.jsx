import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import api from '../api/api';
import './Pages.css';

export default function RestaurantPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart, cart, removeFromCart } = useContext(CartContext);

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        const { data } = await api.get(`/api/restaurants/${id}`);
        setRestaurant(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load restaurant details.');
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurant();
  }, [id]);

  if (loading) return <div className="loading-spinner">Loading menu...</div>;
  if (error) return <div className="container"><div className="error-message">{error}</div></div>;
  if (!restaurant) return <div className="container">Restaurant not found.</div>;

  return (
    <div className="container">
      <div className="restaurant-header">
        <h1 className="page-title">{restaurant.name}</h1>
        <p className="page-subtitle">{restaurant.address}</p>
      </div>

      <div className="menu-grid">
        {restaurant.menuItems?.length === 0 ? (
          <p>This restaurant hasn't added any menu items yet.</p>
        ) : (
           restaurant.menuItems?.map((item) => {
             const cartItem = cart.find(c => c.menuItemId === item.id);
             const quantity = cartItem ? cartItem.quantity : 0;
             
             return (
               <div key={item.id} className="card menu-item-card">
                 <div className="menu-item-info">
                   <h3>{item.name}</h3>
                   <p className="menu-item-desc">{item.description}</p>
                   <p className="menu-item-price">${item.price.toFixed(2)}</p>
                 </div>
                 <div className="menu-item-action">
                   {quantity > 0 ? (
                     <div className="quantity-controls">
                       <button className="btn-qty" onClick={() => removeFromCart(item.id)}>-</button>
                       <span className="qty">{quantity}</span>
                       <button className="btn-qty" onClick={() => addToCart(item, restaurant.id)}>+</button>
                     </div>
                   ) : (
                     <button className="btn btn-primary btn-sm" onClick={() => addToCart(item, restaurant.id)}>
                       Add to Cart
                     </button>
                   )}
                 </div>
               </div>
             )
           })
        )}
      </div>
    </div>
  );
}
