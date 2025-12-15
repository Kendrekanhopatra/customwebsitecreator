import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="navbar">
      <h2 className="logo">Website Builder</h2>
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        
      </div>
      <ul className={menuOpen ? "nav-links open" : "nav-links"}>
        <li><Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link></li>
        <li><Link to="/templates" className={location.pathname === "/templates" ? "active" : ""}>Templates</Link></li>
        <li><Link to="/Help" className={location.pathname === "/Help" ? "active" : ""}>Help</Link></li>
        <li><Link to="/Contact" className={location.pathname === "/Contact" ? "active" : ""}>Contact</Link></li>
        <li><Link to="/login" className="login-btn">Login</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
