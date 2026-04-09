import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../api/api';
import './Pages.css';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // Fallback to userId 1 if not present
        const userId = user?.id || 1; 
        const { data } = await api.get(`/api/orders/user/${userId}`);
        // Sort newest first
        setOrders(data.sort((a,b) => b.id - a.id));
      } catch (err) {
        console.error(err);
        setError('Failed to load orders.');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'status-pending';
      case 'delivered': return 'status-delivered';
      case 'confirmed': return 'status-confirmed';
      default: return 'status-pending';
    }
  };

  if (loading) return <div className="loading-spinner">Loading orders...</div>;
  
  return (
    <div className="container">
      <h1 className="page-title">Order History</h1>
      
      {error && <div className="error-message">{error}</div>}

      {orders.length === 0 ? (
        <div style={{textAlign: 'center', marginTop: '3rem'}}>
           <p className="page-subtitle">You have no past orders.</p>
           <Link to="/" className="btn btn-primary">Find Food</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="card order-card">
              <div className="order-header">
                <div>
                  <span className="order-id">Order #{order.id}</span>
                  <span style={{color: 'var(--text-muted)', marginLeft: '1rem', fontSize: '0.9rem'}}>
                    {new Date(order.createdAt || Date.now()).toLocaleDateString()}
                  </span>
                </div>
                <span className={`order-status ${getStatusClass(order.status)}`}>
                  {order.status || 'PENDING'}
                </span>
              </div>
              <div className="order-body">
                <ul className="order-item-list">
                  {order.orderItems?.map((item) => (
                    <li key={item.id}>
                      {item.quantity}x {item.menuItem?.name || `Item #${item.menuItem?.id}`} — ${(item.price || 0).toFixed(2)}
                    </li>
                  ))}
                </ul>
                <div style={{marginTop: '1rem', fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--text)'}}>
                  Total Summary: ${(order.totalAmount || 0).toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
