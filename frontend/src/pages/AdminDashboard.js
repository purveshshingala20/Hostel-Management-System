import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    pendingApplications: 0,
    pendingComplaints: 0,
    pendingRoomRequests: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
    
    // Set up auto-refresh every 30 seconds
    const interval = setInterval(() => {
      fetchDashboardStats();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      
      // Fetch all stats in parallel
      const [studentsRes, applicationsRes, complaintsRes, roomRequestsRes] = await Promise.all([
        axios.get('http://localhost:8000/api/students/'),
        axios.get('http://localhost:8000/api/new-applications/'),
        axios.get('http://localhost:8000/api/complaints/'),
        axios.get('http://localhost:8000/api/room-change-requests/')
      ]);

      setStats({
        totalStudents: studentsRes.data.length,
        pendingApplications: applicationsRes.data.length,
        pendingComplaints: complaintsRes.data.length,
        pendingRoomRequests: roomRequestsRes.data.length
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      // Set default values if API calls fail
      setStats({
        totalStudents: 0,
        pendingApplications: 0,
        pendingComplaints: 0,
        pendingRoomRequests: 0
      });
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color, bgColor }) => (
    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12 mb-4">
      <div className="card border-0 shadow-sm h-100">
        <div className="card-body">
          <div className="d-flex align-items-center">
            <div className={`${bgColor} rounded-circle p-3 me-3`}>
              <i className={`${icon} text-white fs-4`}></i>
            </div>
            <div className="flex-grow-1">
              <h3 className="mb-1 fw-bold">{loading ? '...' : value}</h3>
              <p className="text-muted mb-0 small">{title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const QuickActionCard = ({ title, description, icon, color, href }) => (
    <div className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-4">
      <a href={href} className="text-decoration-none">
        <div className="card border-0 shadow-sm h-100 hover-lift" 
             style={{ transition: 'transform 0.2s ease-in-out' }}>
          <div className="card-body text-center p-4">
            <div className={`${color} rounded-circle p-3 mx-auto mb-3`} style={{ width: 'fit-content' }}>
              <i className={`${icon} text-white fs-3`}></i>
            </div>
            <h5 className="fw-bold mb-2">{title}</h5>
            <p className="text-muted mb-0 small">{description}</p>
          </div>
        </div>
      </a>
    </div>
  );

  return (
    <AdminLayout>
      <div className="container-fluid">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
              <div className="d-flex align-items-center mb-3 mb-md-0">
                <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                  <i className="fas fa-tachometer-alt text-primary fs-3"></i>
                </div>
                <div>
                  <h2 className="mb-1 fw-bold text-primary fs-3 fs-md-2">Admin Dashboard</h2>
                  <p className="text-muted mb-0 small">Welcome back! Here's what's happening today.</p>
                </div>
              </div>
              <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-2 gap-sm-3">
                <span className="badge bg-primary fs-6 px-3 py-2 text-center">
                  <i className="fas fa-calendar me-1"></i>
                  <span className="d-none d-sm-inline">
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                  <span className="d-sm-none">
                    {new Date().toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="row mb-5">
          <StatCard
            title="Total Students"
            value={stats.totalStudents}
            icon="fas fa-users"
            color="text-primary"
            bgColor="bg-primary"
          />
          <StatCard
            title="Pending Applications"
            value={stats.pendingApplications}
            icon="fas fa-file-alt"
            color="text-warning"
            bgColor="bg-warning"
          />
          <StatCard
            title="Pending Complaints"
            value={stats.pendingComplaints}
            icon="fas fa-exclamation-triangle"
            color="text-danger"
            bgColor="bg-danger"
          />
          <StatCard
            title="Room Change Requests"
            value={stats.pendingRoomRequests}
            icon="fas fa-exchange-alt"
            color="text-info"
            bgColor="bg-info"
          />
        </div>

        {/* Quick Actions */}
        <div className="row mb-4">
          <div className="col-12">
            <h4 className="fw-bold mb-4">
              <i className="fas fa-bolt me-2"></i>
              Quick Actions
            </h4>
          </div>
        </div>

        <div className="row">
          <QuickActionCard
            title="New Applications"
            description="Review and process student applications"
            icon="fas fa-file-alt"
            color="bg-warning"
            href="/admin/new-applications"
          />
          <QuickActionCard
            title="Find Student"
            description="Search for student information"
            icon="fas fa-search"
            color="bg-primary"
            href="/admin/find-student"
          />
          <QuickActionCard
            title="Update Student"
            description="Modify student details"
            icon="fas fa-edit"
            color="bg-success"
            href="/admin/update-student"
          />
          <QuickActionCard
            title="Room Requests"
            description="Handle room change requests"
            icon="fas fa-exchange-alt"
            color="bg-info"
            href="/admin/room-change-requests"
          />
          <QuickActionCard
            title="Complaints"
            description="Review student complaints"
            icon="fas fa-exclamation-triangle"
            color="bg-danger"
            href="/admin/complaints"
          />
          <QuickActionCard
            title="Delete Student"
            description="Remove student from system"
            icon="fas fa-trash-alt"
            color="bg-dark"
            href="/admin/delete-student"
          />
        </div>

        {/* Recent Activity */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-gradient text-white" 
                   style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                <h5 className="mb-0">
                  <i className="fas fa-clock me-2"></i>
                  Recent Activity
                </h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
                    <h6 className="fw-bold mb-3">System Overview</h6>
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-circle text-success me-2" style={{ fontSize: '8px' }}></i>
                      <span className="small">System running smoothly</span>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-circle text-warning me-2" style={{ fontSize: '8px' }}></i>
                      <span className="small">{stats.pendingApplications} applications pending review</span>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-circle text-info me-2" style={{ fontSize: '8px' }}></i>
                      <span className="small">{stats.pendingRoomRequests} room change requests</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <i className="fas fa-circle text-danger me-2" style={{ fontSize: '8px' }}></i>
                      <span className="small">{stats.pendingComplaints} complaints to address</span>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-12">
                    <h6 className="fw-bold mb-3">Quick Tips</h6>
                    <ul className="list-unstyled">
                      <li className="mb-2">
                        <i className="fas fa-lightbulb text-warning me-2"></i>
                        <span className="small">Review applications daily for faster processing</span>
                      </li>
                      <li className="mb-2">
                        <i className="fas fa-lightbulb text-warning me-2"></i>
                        <span className="small">Address complaints promptly to maintain satisfaction</span>
                      </li>
                      <li className="mb-2">
                        <i className="fas fa-lightbulb text-warning me-2"></i>
                        <span className="small">Keep student information updated regularly</span>
                      </li>
                      <li>
                        <i className="fas fa-lightbulb text-warning me-2"></i>
                        <span className="small">Monitor room allocation for optimal space usage</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
