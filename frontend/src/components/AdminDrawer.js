import React from 'react';
import Logo from './Logo';

const AdminDrawer = ({ onClose }) => {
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
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <Logo size="50x50" showText={false} color="white" />
            <div>
              <h5 className="mb-0 fw-bold text-white">Admin Panel</h5>
              <small className="text-white-50">CampusHeaven</small>
            </div>
          </div>
          {/* Mobile Close Button */}
          <button
            className="btn btn-outline-light btn-sm d-lg-none"
            onClick={onClose}
            style={{ width: '32px', height: '32px', padding: 0 }}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-grow-1 p-3">
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3" 
               href="/admin/dashboard"
               onClick={onClose}
               style={{ 
                 transition: 'all 0.3s ease',
                 cursor: 'pointer',
                 position: 'relative',
                 overflow: 'hidden'
               }}
               onMouseEnter={(e) => {
                 e.target.style.transform = 'translateX(8px) scale(1.02)';
                 e.target.style.background = 'linear-gradient(135deg, rgba(13, 110, 253, 0.2) 0%, rgba(13, 110, 253, 0.1) 100%)';
                 e.target.style.boxShadow = '0 4px 15px rgba(13, 110, 253, 0.3)';
                 e.target.style.borderLeft = '4px solid #0d6efd';
               }}
               onMouseLeave={(e) => {
                 e.target.style.transform = 'translateX(0) scale(1)';
                 e.target.style.background = 'transparent';
                 e.target.style.boxShadow = 'none';
                 e.target.style.borderLeft = '4px solid transparent';
               }}>
              <i className="fas fa-tachometer-alt me-3 text-primary"></i>
              <span>Dashboard</span>
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3" 
               href="/admin/new-applications"
               onClick={onClose}
               style={{ 
                 transition: 'all 0.3s ease',
                 cursor: 'pointer',
                 position: 'relative',
                 overflow: 'hidden'
               }}
               onMouseEnter={(e) => {
                 e.target.style.transform = 'translateX(8px) scale(1.02)';
                 e.target.style.background = 'linear-gradient(135deg, rgba(13, 202, 240, 0.2) 0%, rgba(13, 202, 240, 0.1) 100%)';
                 e.target.style.boxShadow = '0 4px 15px rgba(13, 202, 240, 0.3)';
                 e.target.style.borderLeft = '4px solid #0dcaf0';
               }}
               onMouseLeave={(e) => {
                 e.target.style.transform = 'translateX(0) scale(1)';
                 e.target.style.background = 'transparent';
                 e.target.style.boxShadow = 'none';
                 e.target.style.borderLeft = '4px solid transparent';
               }}>
              <i className="fas fa-file-alt me-3 text-info"></i>
              <span>New Applications</span>
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3" 
               href="/admin/find-student"
               onClick={onClose}
               style={{ 
                 transition: 'all 0.3s ease',
                 cursor: 'pointer',
                 position: 'relative',
                 overflow: 'hidden'
               }}
               onMouseEnter={(e) => {
                 e.target.style.transform = 'translateX(8px) scale(1.02)';
                 e.target.style.background = 'linear-gradient(135deg, rgba(25, 135, 84, 0.2) 0%, rgba(25, 135, 84, 0.1) 100%)';
                 e.target.style.boxShadow = '0 4px 15px rgba(25, 135, 84, 0.3)';
                 e.target.style.borderLeft = '4px solid #198754';
               }}
               onMouseLeave={(e) => {
                 e.target.style.transform = 'translateX(0) scale(1)';
                 e.target.style.background = 'transparent';
                 e.target.style.boxShadow = 'none';
                 e.target.style.borderLeft = '4px solid transparent';
               }}>
              <i className="fas fa-search me-3 text-success"></i>
              <span>Find Student</span>
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3" 
               href="/admin/update-student"
               onClick={onClose}
               style={{ 
                 transition: 'all 0.3s ease',
                 cursor: 'pointer',
                 position: 'relative',
                 overflow: 'hidden'
               }}
               onMouseEnter={(e) => {
                 e.target.style.transform = 'translateX(8px) scale(1.02)';
                 e.target.style.background = 'linear-gradient(135deg, rgba(255, 193, 7, 0.2) 0%, rgba(255, 193, 7, 0.1) 100%)';
                 e.target.style.boxShadow = '0 4px 15px rgba(255, 193, 7, 0.3)';
                 e.target.style.borderLeft = '4px solid #ffc107';
               }}
               onMouseLeave={(e) => {
                 e.target.style.transform = 'translateX(0) scale(1)';
                 e.target.style.background = 'transparent';
                 e.target.style.boxShadow = 'none';
                 e.target.style.borderLeft = '4px solid transparent';
               }}>
              <i className="fas fa-edit me-3 text-warning"></i>
              <span>Update Student</span>
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3" 
               href="/admin/delete-student"
               onClick={onClose}
               style={{ 
                 transition: 'all 0.3s ease',
                 cursor: 'pointer',
                 position: 'relative',
                 overflow: 'hidden'
               }}
               onMouseEnter={(e) => {
                 e.target.style.transform = 'translateX(8px) scale(1.02)';
                 e.target.style.background = 'linear-gradient(135deg, rgba(220, 53, 69, 0.2) 0%, rgba(220, 53, 69, 0.1) 100%)';
                 e.target.style.boxShadow = '0 4px 15px rgba(220, 53, 69, 0.3)';
                 e.target.style.borderLeft = '4px solid #dc3545';
               }}
               onMouseLeave={(e) => {
                 e.target.style.transform = 'translateX(0) scale(1)';
                 e.target.style.background = 'transparent';
                 e.target.style.boxShadow = 'none';
                 e.target.style.borderLeft = '4px solid transparent';
               }}>
              <i className="fas fa-trash-alt me-3 text-danger"></i>
              <span>Delete Student</span>
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3" 
               href="/admin/room-change-requests"
               onClick={onClose}
               style={{ 
                 transition: 'all 0.3s ease',
                 cursor: 'pointer',
                 position: 'relative',
                 overflow: 'hidden'
               }}
               onMouseEnter={(e) => {
                 e.target.style.transform = 'translateX(8px) scale(1.02)';
                 e.target.style.background = 'linear-gradient(135deg, rgba(13, 110, 253, 0.2) 0%, rgba(13, 110, 253, 0.1) 100%)';
                 e.target.style.boxShadow = '0 4px 15px rgba(13, 110, 253, 0.3)';
                 e.target.style.borderLeft = '4px solid #0d6efd';
               }}
               onMouseLeave={(e) => {
                 e.target.style.transform = 'translateX(0) scale(1)';
                 e.target.style.background = 'transparent';
                 e.target.style.boxShadow = 'none';
                 e.target.style.borderLeft = '4px solid transparent';
               }}>
              <i className="fas fa-exchange-alt me-3 text-primary"></i>
              <span>Room Change Requests</span>
            </a>
          </li>
          <li className="nav-item mb-2">
            <a className="nav-link text-white d-flex align-items-center p-3 rounded-3" 
               href="/admin/complaints"
               onClick={onClose}
               style={{ 
                 transition: 'all 0.3s ease',
                 cursor: 'pointer',
                 position: 'relative',
                 overflow: 'hidden'
               }}
               onMouseEnter={(e) => {
                 e.target.style.transform = 'translateX(8px) scale(1.02)';
                 e.target.style.background = 'linear-gradient(135deg, rgba(255, 193, 7, 0.2) 0%, rgba(255, 193, 7, 0.1) 100%)';
                 e.target.style.boxShadow = '0 4px 15px rgba(255, 193, 7, 0.3)';
                 e.target.style.borderLeft = '4px solid #ffc107';
               }}
               onMouseLeave={(e) => {
                 e.target.style.transform = 'translateX(0) scale(1)';
                 e.target.style.background = 'transparent';
                 e.target.style.boxShadow = 'none';
                 e.target.style.borderLeft = '4px solid transparent';
               }}>
              <i className="fas fa-exclamation-triangle me-3 text-warning"></i>
              <span>Complaints</span>
            </a>
          </li>
        </ul>
      </div>

      {/* Footer */}
      <div className="p-3 border-top border-light border-opacity-25" 
           style={{ background: 'rgba(0,0,0,0.2)' }}>
        <a className="nav-link text-danger d-flex align-items-center p-3 rounded-3 fw-bold" 
           href="/"
           onClick={onClose}
           style={{ 
             transition: 'all 0.3s ease',
             cursor: 'pointer',
             position: 'relative',
             overflow: 'hidden'
           }}
           onMouseEnter={(e) => {
             e.target.style.transform = 'translateX(8px) scale(1.02)';
             e.target.style.background = 'linear-gradient(135deg, rgba(220, 53, 69, 0.2) 0%, rgba(220, 53, 69, 0.1) 100%)';
             e.target.style.boxShadow = '0 4px 15px rgba(220, 53, 69, 0.3)';
             e.target.style.borderLeft = '4px solid #dc3545';
           }}
           onMouseLeave={(e) => {
             e.target.style.transform = 'translateX(0) scale(1)';
             e.target.style.background = 'transparent';
             e.target.style.boxShadow = 'none';
             e.target.style.borderLeft = '4px solid transparent';
           }}>
          <i className="fas fa-sign-out-alt me-3"></i>
          <span>Logout</span>
        </a>
      </div>
    </div>
  );
};

export default AdminDrawer;
