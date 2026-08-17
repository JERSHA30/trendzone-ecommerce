import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">

      <h1 className="logo">🛍️ TrendZone</h1>

<div className="search-box">

  <div className="search-icon">⌕</div>

  <input
    type="text"
    placeholder="Search Products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

</div>
      <div className="nav-links">

        <Link className="nav-link" to="/">Home</Link>

        <div className="dropdown">

          <button className="dropbtn">
            Categories ▼
          </button>

          <div className="dropdown-content">
            <Link className="nav-link" to="/electronics">Electronics</Link>
            <Link className="nav-link" to="/mobiles">Mobiles</Link>
            <Link className="nav-link" to="/laptops">Laptops</Link>
            <Link className="nav-link" to="/makeup">Makeup</Link>
            <Link className="nav-link" to="/health">Health</Link>
            <Link className="nav-link" to="/groceries">Groceries</Link>
            <Link className="nav-link" to="/fashion">Fashion</Link>
            <Link className="nav-link" to="/stationary">Stationary</Link>
          </div>

        </div>

        <Link className="nav-link" to="/wishlist">
          Wishlist ❤️
        </Link>

        <Link className="nav-link" to="/reviews">
          Reviews ⭐
        </Link>

        <Link className="nav-link" to="/cart">
          Cart 🛒
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;