import { useEffect, useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Orders({ token }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    if (!token) return setLoading(false);
    try {
      const res = await axios.get(`${API}/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  const handleCancelOrder = async (orderId) => {
    try {
      await axios.patch(
        `${API}/orders/${orderId}/cancel`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: 'Cancelled' } : o))
      );
    } catch (err) {
      console.error(err);
    }
  };

  if (!token) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">Please login to view your orders.</div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">My Orders</h2>
      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <div className="alert alert-info">No orders placed yet.</div>
      ) : (
        <div className="row g-3">
          {orders.map((order) => (
            <div key={order._id} className="col-12">
              <div className="bg-white rounded border shadow-2xs p-3">
                <div className="d-flex flex-wrap justify-content-between align-items-center border-bottom pb-2 mb-2 gap-2">
                  <div>
                    <strong>Order ID:</strong> <code>{order._id}</code>
                    <div className="small text-muted">
                      Ship to: {order.customerName} — {order.shippingAddress}
                    </div>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span
                      className={`badge ${
                        order.status === 'Cancelled' ? 'bg-danger' : 'bg-success'
                      }`}
                    >
                      {order.status}
                    </span>
                    {order.status !== 'Cancelled' && (
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleCancelOrder(order._id)}
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
                <ul className="list-unstyled mb-2 small">
                  {order.items.map((item, idx) => (
                    <li key={idx}>
                      {item.name} × {item.quantity} — ₹{item.price * item.quantity}
                    </li>
                  ))}
                </ul>
                <div className="fw-bold text-end">Total Amount: ₹{order.totalAmount}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}