import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Cart({ cart, onUpdateQty, onRemove, onClearCart, token, user }) {
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [shippingAddress, setShippingAddress] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError('');
    if (!token) {
      return setError('Please login first to place an order.');
    }
    if (!customerName.trim() || shippingAddress.trim().length < 8) {
      return setError('Please enter your full name and a valid shipping address (min 8 chars).');
    }

    setSubmitting(true);
    try {
      await axios.post(
        `${API}/orders`,
        {
          customerName,
          shippingAddress,
          items: cart.map((i) => ({
            productId: i._id,
            name: i.name,
            price: i.price,
            quantity: i.quantity
          })),
          totalAmount
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onClearCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container py-5">
        <div className="bg-white p-5 rounded border text-center">
          <h5 className="fw-bold mb-2">Your cart is empty!</h5>
          <p className="text-muted mb-0">Add items from the storefront to see them here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="bg-white rounded border shadow-2xs p-3">
            <h5 className="fw-bold border-bottom pb-2 mb-3">Shopping Cart ({totalItems})</h5>
            {cart.map((item) => (
              <div
                key={item._id}
                className="d-flex justify-content-between align-items-center border-bottom py-3 gap-2"
              >
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '64px', height: '64px', objectFit: 'contain' }}
                    className="border rounded p-1 bg-light"
                  />
                  <div>
                    <h6 className="mb-1 fw-semibold">{item.name}</h6>
                    <small className="text-muted">₹{item.price} each</small>
                    <div className="d-flex align-items-center gap-2 mt-2">
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm py-0 px-2"
                        onClick={() => onUpdateQty(item._id, -1)}
                      >
                        -
                      </button>
                      <span className="fw-semibold small px-1">{item.quantity}</span>
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm py-0 px-2"
                        onClick={() => onUpdateQty(item._id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="text-end">
                  <div className="fw-bold mb-1">₹{item.price * item.quantity}</div>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => onRemove(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="bg-white rounded border shadow-2xs p-4">
            <h6 className="fw-bold text-uppercase text-muted border-bottom pb-2 mb-3">
              Price Details
            </h6>
            <div className="d-flex justify-content-between mb-2">
              <span>Price ({totalItems} items)</span>
              <span>₹{totalAmount}</span>
            </div>
            <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
              <span>Delivery Charges</span>
              <span className="text-success fw-semibold">FREE</span>
            </div>
            <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
              <span>Total Amount</span>
              <span>₹{totalAmount}</span>
            </div>

            {error && <div className="alert alert-danger py-2 small">{error}</div>}

            <form onSubmit={handleCheckout}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Customer Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Delivery Address</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="House no, street, city, pincode"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                />
              </div>
              <button type="submit" className="btn deal-btn w-100 py-2" disabled={submitting}>
                {submitting ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}