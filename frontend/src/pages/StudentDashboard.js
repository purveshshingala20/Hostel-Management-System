import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserNavbar from '../components/UserNavbar';
import Footer from '../components/Footer';

const StudentDashboard = () => {
  const studentId = localStorage.getItem('student_id');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudentProfile = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:8000/api/find-student/?student_id=${studentId}`);
        setProfile(response.data);
      } catch (error) {
        console.error('Error fetching student profile:', error);
      } finally {
        setLoading(false);
      }
    };

    if (studentId) {
      fetchStudentProfile();
    }
  }, [studentId]);

  if (!studentId) {
    return (
      <div>
        <UserNavbar />
        <div className="container mt-5 pt-5">
          <div className="alert alert-danger text-center">
            <i className="fas fa-exclamation-triangle me-2"></i>
            No student ID found. Please log in again.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <UserNavbar />
      
      <div className="container-fluid" style={{ marginTop: '76px' }}>
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                <i className="fas fa-user-graduate text-primary fs-3"></i>
              </div>
              <div>
                <h2 className="mb-1 fw-bold text-primary">Student Dashboard</h2>
                <p className="text-muted mb-0">Welcome back! Here's your profile information</p>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading your profile...</p>
          </div>
        ) : profile ? (
          <div className="row">
            {/* Profile Card */}
            <div className="col-lg-8 mb-4">
              <div className="card border-0 shadow-sm">
                <div className="card-header text-white" 
                     style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                  <h5 className="mb-0">
                    <i className="fas fa-user me-2"></i>
                    Personal Information
                  </h5>
                </div>
                <div className="card-body p-4">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-user text-primary"></i>
                        </div>
                        <div>
                          <small className="text-muted">Full Name</small>
                          <div className="fw-semibold">{profile.name || 'N/A'}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-success bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-id-card text-success"></i>
                        </div>
                        <div>
                          <small className="text-muted">Student ID</small>
                          <div className="fw-semibold">{profile.student_id || 'N/A'}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-envelope text-info"></i>
                        </div>
                        <div>
                          <small className="text-muted">Email Address</small>
                          <div className="fw-semibold">{profile.email || 'N/A'}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-warning bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-phone text-warning"></i>
                        </div>
                        <div>
                          <small className="text-muted">Phone Number</small>
                          <div className="fw-semibold">{profile.phone_number || profile.phone || 'N/A'}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-danger bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-bed text-danger"></i>
                        </div>
                        <div>
                          <small className="text-muted">Room Number</small>
                          <div className="fw-semibold">
                            <span className="badge bg-primary">{profile.room_number || 'N/A'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-secondary bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-credit-card text-secondary"></i>
                        </div>
                        <div>
                          <small className="text-muted">Fee Status</small>
                          <div className="fw-semibold">
                            <span className={`badge ${profile.fee_status === 'paid' ? 'bg-success' : 'bg-warning'}`}>
                              {profile.fee_status || 'N/A'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-dark bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-percentage text-dark"></i>
                        </div>
                        <div>
                          <small className="text-muted">12th Percentage</small>
                          <div className="fw-semibold">
                            <span className="badge bg-info">{profile.percentage_12th || 'N/A'}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-calendar text-primary"></i>
                        </div>
                        <div>
                          <small className="text-muted">Admission Date</small>
                          <div className="fw-semibold">{profile.date || 'N/A'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Photo & Quick Actions */}
            <div className="col-lg-4 mb-4">
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body text-center p-4">
                  <img
                    src={
                      profile.student_photo
                        ? `http://localhost:8000${profile.student_photo}`
                        : 'https://via.placeholder.com/200x250?text=No+Photo'
                    }
                    alt="Student"
                    className="img-fluid rounded-circle border shadow-sm mb-3"
                    style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                  />
                  <h5 className="fw-bold text-primary mb-2">{profile.name}</h5>
                  <p className="text-muted mb-3">Student ID: {profile.student_id}</p>
                  
                  <div className="d-grid gap-2">
                    <a
                      href={`http://localhost:8000${profile.result_file}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-primary btn-sm"
                    >
                      <i className="fas fa-file-pdf me-1"></i>
                      View Result File
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="card border-0 shadow-sm">
                <div className="card-header text-white" 
                     style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                  <h6 className="mb-0">
                    <i className="fas fa-bolt me-2"></i>
                    Quick Actions
                  </h6>
                </div>
                <div className="card-body p-3">
                  <div className="d-grid gap-2">
                    <a href="/student/room-change" className="btn btn-outline-primary btn-sm">
                      <i className="fas fa-exchange-alt me-1"></i>
                      Request Room Change
                    </a>
                    <a href="/student-complaint" className="btn btn-outline-warning btn-sm">
                      <i className="fas fa-exclamation-triangle me-1"></i>
                      Submit Complaint
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="alert alert-danger text-center">
            <i className="fas fa-exclamation-triangle me-2"></i>
            Failed to load profile information. Please try again.
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default StudentDashboard;
