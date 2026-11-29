export default function ProductModal({ product, onClose, onAddToCart, onBuyNow }) {
  if (!product) return null;

  const mrp = Math.round(product.price * 1.25);
  const discount = Math.round(((mrp - product.price) / mrp) * 100);

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)' }}
      onClick={onClose}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content border-0 shadow">
          <div className="modal-header border-bottom">
            <h5 className="modal-title fw-bold">Product Details</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body p-4">
            <div className="row g-4 align-items-center">
              <div className="col-md-5 text-center bg-light p-3 rounded border">
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ maxHeight: '240px', maxWidth: '100%', objectFit: 'contain' }}
                />
              </div>
              <div className="col-md-7">
                <span className="badge bg-secondary mb-2">{product.category}</span>
                <h4 className="fw-bold mb-2">{product.name}</h4>
                <div className="d-flex align-items-center gap-2 mb-3">
                  <span className="rating-pill">4.4 ★</span>
                  <span className="text-muted small">In Stock ({product.stock ?? 20} available)</span>
                </div>
                <div className="d-flex align-items-baseline gap-2 mb-3">
                  <span className="fw-bold fs-3 text-dark">₹{product.price}</span>
                  <span className="text-muted text-decoration-line-through">₹{mrp}</span>
                  <span className="text-success fw-semibold">{discount}% off</span>
                </div>
                <p className="text-muted mb-4">{product.description}</p>
                <ul className="list-unstyled small text-muted mb-4">
                  <li>✓ Free delivery & 7-day replacement policy</li>
                  <li>✓ Cash on Delivery & Instant Order Confirmation</li>
                </ul>
                <div className="d-flex gap-2">
                  <button
                    className="btn deal-btn flex-fill py-2"
                    onClick={() => {
                      onAddToCart(product);
                      onClose();
                    }}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="btn buy-now-btn flex-fill py-2"
                    onClick={() => {
                      onBuyNow(product);
                      onClose();
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
