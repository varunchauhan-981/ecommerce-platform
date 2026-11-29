import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import Production from '../components/Production';
import ProductModal from '../components/ProductModal';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home'];

export default function Home({ onAddToCart, onBuyNow }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/products`, {
        params: { search, category }
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    if (sortBy === 'price-asc') return copy.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return copy.sort((a, b) => b.price - a.price);
    return copy;
  }, [products, sortBy]);

  return (
    <div>
      <div className="subnav-strip py-2 mb-4 shadow-2xs">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div className="d-flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`btn btn-sm rounded-pill px-3 ${
                  category === cat ? 'btn-primary fw-semibold' : 'btn-outline-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="d-flex flex-wrap gap-2 align-items-center" style={{ flexGrow: 1, maxWidth: '580px' }}>
            <input
              type="text"
              className="form-control form-control-sm"
              style={{ flex: 1, minWidth: '190px' }}
              placeholder="Search for products, brands and more..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="form-select form-select-sm"
              style={{ width: '175px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">
            {category === 'All' ? 'Top Deals For You' : `${category} Deals`}
          </h5>
          <span className="text-muted small">{sortedProducts.length} items</span>
        </div>

        {loading ? (
          <div className="bg-white p-5 text-center rounded border">Loading products...</div>
        ) : sortedProducts.length === 0 ? (
          <div className="alert alert-warning">No products found.</div>
        ) : (
          <div className="row">
            {sortedProducts.map((item) => (
              <Production
                key={item._id}
                product={item}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
                onSelectProduct={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={onAddToCart}
        onBuyNow={onBuyNow}
      />
    </div>
  );
}