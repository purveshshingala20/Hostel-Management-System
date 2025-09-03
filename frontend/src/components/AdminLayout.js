// src/components/AdminLayout.jsx
import React, { useState, useEffect } from 'react';
import AdminDrawer from './AdminDrawer';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 992); // Bootstrap lg breakpoint
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      {/* Mobile Toggle Button - Only show when sidebar is closed */}
      {!sidebarOpen && (
        <button
          className="btn btn-primary d-lg-none position-fixed"
          style={{
            top: '16px',
            left: '16px',
            zIndex: 1001,
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}
          onClick={toggleSidebar}
        >
          <i className="fas fa-bars"></i>
        </button>
      )}

      {/* Desktop Sidebar - Always visible on lg+ */}
      <div 
        className="d-none d-lg-block"
        style={{ 
          width: '280px',
          position: 'fixed',
          top: 0,
          left: 0,
          height: '100vh',
          zIndex: 1000
        }}
      >
        <AdminDrawer onClose={closeSidebar} />
      </div>

      {/* Mobile Sidebar - Collapsible on smaller screens */}
      <div 
        className={`d-lg-none ${sidebarOpen ? 'd-block' : 'd-none'}`}
        style={{ 
          width: '280px',
          position: 'fixed',
          top: 0,
          left: 0,
          height: '100vh',
          zIndex: 1000,
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease-in-out'
        }}
      >
        <AdminDrawer onClose={closeSidebar} />
      </div>

      {/* Main Content Area */}
      <div 
        className="flex-grow-1" 
        style={{ 
          marginLeft: isMobile ? '0' : '280px',
          transition: 'margin-left 0.3s ease-in-out'
        }}
      >
        {/* Content Container with responsive padding */}
        <div className="p-2 p-sm-3 p-md-4 p-lg-4">
          {/* Mobile Header Spacer */}
          <div className="d-lg-none" style={{ height: '70px' }}></div>
          
          {/* Main Content */}
          <div className="container-fluid">
            {children}
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && isMobile && (
        <div 
          className="d-lg-none position-fixed"
          style={{
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 999
          }}
          onClick={closeSidebar}
        ></div>
      )}
    </div>
  );
};

export default AdminLayout;
