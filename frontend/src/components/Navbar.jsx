import { Link } from 'react-router-dom';

export default function Navbar({ cartCount, user, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark store-header sticky-top py-2 shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4 text-warning" to="/">
          ShopKart
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-2">
            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/cart">
                Cart <span className="badge bg-warning text-dark ms-1">{cartCount}</span>
              </Link>
            </li>
            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link fw-medium" to="/orders">Orders</Link>
                </li>
                <li className="nav-item">
                  <span className="nav-link text-light small">Hello, {user.name}</span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light btn-sm" onClick={onLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="btn btn-light btn-sm fw-semibold px-3" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn deal-btn btn-sm px-3" to="/register">
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}