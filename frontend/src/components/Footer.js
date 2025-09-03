import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <div className="container">
        <div className="row">
          {/* Brand Section */}
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="d-flex align-items-center mb-3">
              <div style={{ width: '50px', height: '50px' }}>
                <Logo size="50x50" showText={false} color="white" />
              </div>
              <h5 className="mb-0 fw-bold ms-2">CampusHeaven</h5>
            </div>
            <p className="text-muted mb-3">
              Your home away from home. We provide comfortable, safe, and modern student accommodation 
              with excellent facilities and a supportive community environment.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-white fs-5">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-muted text-decoration-none">About Us</Link>
              </li>
              <li className="mb-2">
                <Link to="/facilities" className="text-muted text-decoration-none">Facilities</Link>
              </li>
              <li className="mb-2">
                <Link to="/admission" className="text-muted text-decoration-none">Admission</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-bold mb-3">Our Services</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <span className="text-muted">Student Accommodation</span>
              </li>
              <li className="mb-2">
                <span className="text-muted">24/7 Security</span>
              </li>
              <li className="mb-2">
                <span className="text-muted">Wi-Fi & Internet</span>
              </li>
              <li className="mb-2">
                <span className="text-muted">Laundry Services</span>
              </li>
              <li className="mb-2">
                <span className="text-muted">Study Rooms</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-bold mb-3">Contact Info</h6>
            <div className="mb-3">
              <div className="d-flex align-items-center mb-2">
                <i className="fas fa-map-marker-alt text-primary me-2"></i>
                <span className="text-muted">123 University Ave, City, State 12345</span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <i className="fas fa-phone text-primary me-2"></i>
                <span className="text-muted">+1 (555) 123-4567</span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <i className="fas fa-envelope text-primary me-2"></i>
                <span className="text-muted">info@campusheaven.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="row pt-4 border-top border-secondary">
          <div className="col-md-6">
            <p className="text-muted mb-0">
              © 2024 CampusHeaven. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="text-muted mb-0">
              Designed with <i className="fas fa-heart text-danger"></i> for students
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
