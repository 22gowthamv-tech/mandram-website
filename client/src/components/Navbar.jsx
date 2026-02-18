import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // We will create this small CSS file next

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li><Link to="/">முகப்பு</Link></li> {/* Home */}
        <li><Link to="/coordinators">ஒருங்கிணைப்பாளர்கள்</Link></li> {/* Coordinators */}
        <li><Link to="/about">எங்களைப் பற்றி</Link></li> {/* About Us */}
        <li><Link to="/contact">தொடர்பு</Link></li> {/* Contact */}
      </ul>
    </nav>
  );
};

export default Navbar;