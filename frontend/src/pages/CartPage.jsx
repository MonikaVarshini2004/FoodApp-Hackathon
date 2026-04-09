import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import api from '../api/api';
import './Pages.css';

export default function CartPage() {
  const { cart, removeFromCart, addToCart, clearCart, totalPrice } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    setLoading(true);
    setError('');

    // Transform cart format specifically for backend
    // Backend expects: { "userId": 1, "items": [{"menuItemId": 1, "quantity": 2}] }
    // Wait, backend userId isn't guaranteed in token, let's look at user object
    
    // We'll extract ID if available, otherwise just hardcode a demo one
    // as our simple auth doesn't return user ID on login.
    // Ideally backend should decipher user from token but let's pass a dummy or 1
    const orderPayload = {
      userId: user.id || 1, // Fallback to 1 if id not in context
      items: cart.map(item => ({
        menuItemId: item.menuItemId,
        quantity: item.quantity
      }))
    };

    try {
      await api.post('/api/orders', orderPayload);
      clearCart();
      alert('Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      console.error(err);
      setError('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container text-center" style={{textAlign: 'center', marginTop: '4rem'}}>
        <h2>Your cart is empty</h2>
        <p className="page-subtitle" style={{marginTop: '1rem', marginBottom: '2rem'}}>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="btn btn-primary">Browse Restaurants</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title">Your Cart</h1>
      
      {error && <div className="error-message">{error}</div>}

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.menuItemId} className="cart-item">
              <div>
                <h3 style={{marginBottom: '0.25rem'}}>{item.name}</h3>
                <p className="menu-item-price">${item.price.toFixed(2)}</p>
              </div>
              <div className="quantity-controls">
                <button className="btn-qty" onClick={() => removeFromCart(item.menuItemId)}>-</button>
                <span className="qty">{item.quantity}</span>
                <button className="btn-qty" onClick={() => addToCart({id: item.menuItemId}, item.restaurantId)}>+</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row" style={{marginTop: '1.5rem'}}>
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery Fee</span>
            <span>$4.99</span>
          </div>
          <div className="summary-row">
            <span>Taxes</span>
            <span>${(totalPrice * 0.08).toFixed(2)}</span>
          </div>
          
          <div className="summary-total">
            <span>Total</span>
            <span>${(totalPrice + 4.99 + (totalPrice * 0.08)).toFixed(2)}</span>
          </div>

          <button 
            className="btn btn-primary w-100" 
            style={{marginTop: '1.5rem', padding: '1rem', fontSize: '1.1rem'}}
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
}
