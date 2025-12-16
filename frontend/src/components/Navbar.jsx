import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import './Navbar.css';

const Navbar = ({ user, cartCount, logout }) => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="logo">
            <h1>FlexiDrop</h1>
          </Link>
          
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            
            <Link to="/cart" className="nav-link cart-link">
              <FaShoppingCart />
              <span>Cart</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
            
            {user ? (
              <div className="user-menu">
                <Link to="/profile" className="nav-link">
                  <FaUser />
                  <span>{user.name}</span>
                </Link>
                <Link to="/orders" className="nav-link">Orders</Link>
                {user.isAdmin && (
                  <Link to="/admin" className="nav-link admin-link">Admin</Link>
                )}
                <button onClick={logout} className="logout-btn">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="nav-link">
                <FaUser />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

