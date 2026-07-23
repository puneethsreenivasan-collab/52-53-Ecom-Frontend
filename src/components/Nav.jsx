import React from "react";
import { Link } from "react-router-dom";
import "../styles/Nav.css";

const Navbar = () => {
  return (
    <nav>
      {/* Logo */}
      <div className="nav-logo">
        <h2>Panther E-com</h2>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/mens">Mens</Link>
        <Link to="/womens">Womens</Link>
        <Link to="/kids">Kids</Link>
        <Link to="/beauty">Beauty</Link>
        <Link to="/genz">GenZ</Link>
      </div>

      {/* Search */}
      <div className="nav-search">
        <input type="text" placeholder="Search..." />
      </div>

      {/* Right Side Buttons */}
      <div className="nav-btn">
        <Link to="/bag">
          <button>👜 Bag</button>
        </Link>

        <Link to="/login">
          <button>Login</button>
        </Link>

        <Link to="/register">
          <button>Register</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;