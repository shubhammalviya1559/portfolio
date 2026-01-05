import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  // State to manage the menu open/close
  const [click, setClick] = useState(false);

  // Toggle function
  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  return (
    <nav className="navbar-container">
      <div className="nav-wrapper">
        
        {/* Logo */}
        <a href="/" className="logo" onClick={closeMobileMenu}>
          <span className="text-grey">SHUB</span>
          <span className="text-white">HAM</span>
        </a>

        <div className="menu-icon" onClick={handleClick}>

          <i className={click ? 'fas fa-times' : 'fas fa-bars'} />
        </div>

        <ul className={click ? 'nav-menu active' : 'nav-menu'}>
          
            {/* Links */}
            <li className='nav-item'>
              <a href="#about" className="nav-link" onClick={closeMobileMenu}>About</a>
            </li>
            <li className='nav-item'>
              <a href="#skills" className="nav-link" onClick={closeMobileMenu}>Skills</a>
            </li>
            <li className='nav-item'>
              <a href="#projects" className="nav-link" onClick={closeMobileMenu}>Projects</a>
            </li>
            <li className='nav-item'>
              <a href="#contact" className="nav-link" onClick={closeMobileMenu}>Contact</a>
            </li>

        </ul>

      </div>
    </nav>
  );
};

export default Navbar;