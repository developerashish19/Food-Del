import React from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-left">
        <img src={assets.logo} alt="Logo" className="logo" />
      </div>

      {/* Menu */}
      <ul className="navbar-menu">
        <li className="active">Home</li>
        <li>Menu</li>
        <li>Mobile App</li>
        <li>Contact Us</li>
      </ul>

      {/* Right side */}
      <div className="navbar-right">
        <div className="navbar-icon">
          <img src={assets.search_icon} alt="Search" />
        </div>
        <div className="navbar-icon basket">
          <img src={assets.basket_icon} alt="Basket" />
          <span className="dot"></span>
        </div>
        <button className="btn-signin">Sign In</button>
      </div>
    </nav>
  );
};

export default Navbar;
