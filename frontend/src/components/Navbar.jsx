import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { totalItems } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">Cravey</Link>
      </div>
      <div className="nav-links">
        {user ? (
          <>
            <span className="nav-welcome">Hi, {user.username}</span>
            <Link to="/">Home</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/cart" className="nav-cart">
              Cart {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </Link>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn-login">Login</Link>
        )}
      </div>
    </nav>
  );
}
