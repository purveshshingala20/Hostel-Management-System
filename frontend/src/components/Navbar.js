import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top transition-all ${isScrolled ? 'navbar-dark bg-dark shadow-lg' : 'navbar-dark'}`}
      style={{
        background: isScrolled
          ? '#2c3e50'
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        transition: 'all 0.3s ease',
        zIndex: 1030
      }}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <Logo size="50x50" color="white" />
        </Link>

        {/* Toggler Button */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
                className={`nav-link px-3 ${isActive('/') ? 'active fw-bold' : ''}`}
                to="/"
              >
                <i className="fas fa-home me-1"></i>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link px-3 ${isActive('/about') ? 'active fw-bold' : ''}`}
                to="/about"
              >
                <i className="fas fa-info-circle me-1"></i>
                About Us
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link px-3 ${isActive('/facilities') ? 'active fw-bold' : ''}`}
                to="/facilities"
              >
                <i className="fas fa-star me-1"></i>
                Facilities
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link px-3 ${isActive('/admission') ? 'active fw-bold' : ''}`}
                to="/admission"
              >
                <i className="fas fa-user-plus me-1"></i>
                Admission
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link
                className="btn btn-outline-light btn-sm  px-3 fs-7 py-2 fw-bold"
                to="/login"
                style={{ borderRadius: '20px' }}
              >
                <i className="fas fa-sign-in-alt me-1"></i>
                Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
