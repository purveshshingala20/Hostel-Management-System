import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";

const UserNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  // const [showDropdown, setShowDropdown] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const studentId = localStorage.getItem('student_id');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('student_id');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar navbar-expand-lg fixed-top transition-all ${isScrolled ? 'navbar-dark bg-dark shadow-lg' : 'navbar-dark'}`}
         style={{
           background: isScrolled ? '#2c3e50' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
           transition: 'all 0.3s ease',
           zIndex: 1030
         }}>
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/student-dashboard">
          <Logo size="50x50" color="white" />
          <span className="fs-4 ms-2">Student Portal</span>
        </Link>
        
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#userNavbarNav"
          aria-controls="userNavbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="userNavbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link 
                className={`nav-link px-3 ${isActive('/student-dashboard') ? 'active fw-bold' : ''}`} 
                to="/student-dashboard"
              >
                <i className="fas fa-tachometer-alt me-1"></i>
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link px-3 ${isActive('/student/room-change') ? 'active fw-bold' : ''}`} 
                to="/student/room-change"
              >
                <i className="fas fa-exchange-alt me-1"></i>
                Room Change
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link px-3 ${isActive('/student-complaint') ? 'active fw-bold' : ''}`} 
                to="/student-complaint"
              >
                <i className="fas fa-exclamation-triangle me-1"></i>
                Complaints
              </Link>
            </li>
            
            {/* User Profile Dropdown */}
            <li className="nav-item dropdown ms-3">
              <div className="d-flex align-items-center">
                {/* <div className="bg-white bg-opacity-20 rounded-circle p-2 me-2">
                  <i className="fas fa-user text-white"></i>
                </div> */}
                <span className="text-white me-2 fs-6 fw-bold">ID: {studentId}</span>
                {/* <button
                  className="btn btn-outline-light btn-sm dropdown-toggle"
                  type="button"
                  id="userDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ borderRadius: '20px' }}
                >
                  <i className="fas fa-cog me-1"></i>
                  Menu
                </button> */}
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                  <li>
                    <Link className="dropdown-item" to="/student-dashboard">
                      <i className="fas fa-user me-2"></i>
                      My Profile
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/student/room-change">
                      <i className="fas fa-bed me-2"></i>
                      Room Management
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/student-complaint">
                      <i className="fas fa-comment me-2"></i>
                      Submit Complaint
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>
                      <i className="fas fa-sign-out-alt me-2"></i>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </li>
            
            {/* Prominent Logout Button */}
            <li className="nav-item ms-3">
              <button 
                className="btn btn-danger btn-sm" 
                onClick={handleLogout}
                style={{ borderRadius: '20px' }}
              >
                <i className="fas fa-sign-out-alt me-1"></i>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;
