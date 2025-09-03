import React from 'react';
import Logo from './Logo';

const StudentDrawer = () => {
  return (
    <div
      className="d-flex flex-column text-white vh-100 p-0 mt-0 shadow-lg"
      style={{
        width: '280px',
        position: 'fixed',
        top: 0,
        left: 0,
        height: '100vh',
        zIndex: 1000,
        background: 'linear-gradient(180deg, #2c3e50 0%, #34495e 50%, #2c3e50 100%)',
      }}
    >
      {/* Header */}
      <div className="p-4 border-bottom border-light border-opacity-25" 
           style={{ background: 'rgba(0,0,0,0.2)' }}>
        <div className="d-flex align-items-center">
          <Logo size="50x50" showText={false} color="white" />
          <div>
            <h5 className="mb-0 fw-bold text-white">Student Panel</h5>
            <small className="text-white-50">CampusHeaven</small>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-grow-1 p-3">
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3 hover-bg-light hover-bg-opacity-10 transition-all" 
               href="/student-dashboard"
               style={{ transition: 'all 0.3s ease' }}>
              <i className="fas fa-tachometer-alt me-3 text-primary"></i>
              <span>Dashboard</span>
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3 hover-bg-light hover-bg-opacity-10 transition-all" 
               href="/room-change-request"
               style={{ transition: 'all 0.3s ease' }}>
              <i className="fas fa-exchange-alt me-3 text-info"></i>
              <span>Room Change Request</span>
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3 hover-bg-light hover-bg-opacity-10 transition-all" 
               href="/complaint"
               style={{ transition: 'all 0.3s ease' }}>
              <i className="fas fa-exclamation-triangle me-3 text-warning"></i>
              <span>Submit Complaint</span>
            </a>
          </li>
        </ul>
      </div>

      {/* Footer */}
      <div className="p-3 border-top border-light border-opacity-25" 
           style={{ background: 'rgba(0,0,0,0.2)' }}>
        <a className="nav-link text-danger d-flex align-items-center p-3 rounded-3 hover-bg-danger hover-bg-opacity-10 transition-all fw-bold" 
           href="/"
           style={{ transition: 'all 0.3s ease' }}>
          <i className="fas fa-sign-out-alt me-3"></i>
          <span>Logout</span>
        </a>
      </div>
    </div>
  );
};

export default StudentDrawer;
