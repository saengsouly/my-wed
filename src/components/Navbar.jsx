
import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { FaSearch, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      {/* ===== ສ່ວນເບື້ອງຊ້າຍ (ປ່ຽນເປັນໂຕໜັງສື) ===== */}
      <a href="/" className="nav-logo">
        NATURE
      </a>

      {/* ===== ສ່ວນເບື້ອງຂວາ (ເມນູຈໍໃຫຍ່ + ໄອຄອນ) ===== */}
      <div className="navbar-right">
        <ul className="nav-menu">
          <li className="nav-item"><a href="/SignUpPage" className="nav-link">ລ໋ອກ</a></li>
          <li className="nav-item"><a href="/Hero" className="nav-link">ໜ້າຫຼັກ</a></li>
          <li className="nav-item"><a href="/about" className="nav-link">ກ່ຽວກັບ</a></li>
          <li className="nav-item"><a href="/convenience" className="nav-link">ບໍລິການ</a></li>
          <li className="nav-item"><a href="/contact" className="nav-link">ຕິດຕໍ່</a></li>
        </ul>

        <div className="nav-icons">
          <button className="icon-button desktop-search-icon"><FaSearch /></button>
          <button className="icon-button mobile-menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* === Dropdown Menu ສໍາລັບມືຖື === */}
      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <a href="/SignUpPage" className="mobile-link" onClick={toggleMenu}>ລ່ອກ</a>
        <a href="/Hero" className="mobile-link" onClick={toggleMenu}>ໜ້າຫຼັກ</a>
        <a href="/about" className="mobile-link" onClick={toggleMenu}>ກ່ຽວກັບ</a>
        <a href="/convenience" className="mobile-link" onClick={toggleMenu}>ບໍລິການ</a>
        <a href="/contact" className="mobile-link" onClick={toggleMenu}>ຕິດຕໍ່</a>
      </div>
    </nav>
  );
};

export default Navbar;