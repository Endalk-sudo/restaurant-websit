import {Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import BurgerMenu from "./BurgerMenu"
import CloseButton from "./CloseButton"
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu =()=>{
    setIsMenuOpen(!isMenuOpen);
  }
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Restaurant
        </Link>
        <ul className={`nav-menu ${isMenuOpen ? "active-on" : "" }`}>
          <li className="nav-item">
            <NavLink to="/" className="nav-links">
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/menu" className="nav-links">
              Menu
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about" className="nav-links">
              About
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/services" className="nav-links">
              Services
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className="nav-links">
              Contact
            </NavLink>
          </li>
        </ul>
        {/* Mobile Menu Toggle */}
        <div className="nav-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <CloseButton /> :  <BurgerMenu />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
