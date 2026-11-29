export default function Production({ product, onAddToCart, onBuyNow, onSelectProduct }) {
  const mrp = Math.round(product.price * 1.25);
  const discount = Math.round(((mrp - product.price) / mrp) * 100);

  return (
    <div className="col-sm-6 col-lg-4 mb-4">
      <div className="product-card h-100 d-flex flex-column">
        <div className="product-img-wrap" onClick={() => onSelectProduct(product)} title="Click for details">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="p-3 d-flex flex-column flex-grow-1">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="rating-pill">4.4 ★</span>
            <span className="text-muted small">{product.category}</span>
          </div>

          <h6
            className="fw-semibold text-dark mb-1"
            style={{ cursor: 'pointer' }}
            onClick={() => onSelectProduct(product)}
          >
            {product.name}
          </h6>
          <p className="text-muted small mb-3" style={{ lineHeight: '1.35' }}>
            {product.description}
          </p>

          <div className="mt-auto">
            <div className="d-flex align-items-baseline gap-2 mb-3">
              <span className="fw-bold fs-5 text-dark">₹{product.price}</span>
              <span className="text-muted text-decoration-line-through small">₹{mrp}</span>
              <span className="text-success fw-semibold small">{discount}% off</span>
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn deal-btn flex-fill btn-sm py-2"
                onClick={() => onAddToCart(product)}
              >
                Add to Cart
              </button>
              <button
                className="btn buy-now-btn flex-fill btn-sm py-2"
                onClick={() => onBuyNow(product)}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}