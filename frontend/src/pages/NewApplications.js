// src/pages/NewApplications.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

const NewApplications = () => {
  const [applications, setApplications] = useState([]);
  const [roomOptions, setRoomOptions] = useState({});
  const [selectedRooms, setSelectedRooms] = useState({});
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({}); // Track per-student action state

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8000/api/new-applications/');
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoomChange = (studentId, room) => {
    setSelectedRooms(prev => ({ ...prev, [studentId]: room }));
  };

  const fetchAvailableRooms = async (studentId) => {
    if (!roomOptions[studentId]) {
      try {
        const res = await axios.get('http://localhost:8000/api/available-rooms/');
        setRoomOptions(prev => ({ ...prev, [studentId]: res.data }));
      } catch (error) {
        console.error('Error fetching rooms:', error);
      }
    }
  };

  const handleConfirm = async (studentId, name, email, password) => {
    if (actionLoading[studentId]) return; // prevent double click
    const roomNumber = selectedRooms[studentId];
    if (!roomNumber) {
      alert('Please select a room.');
      return;
    }

    try {
      setActionLoading(prev => ({ ...prev, [studentId]: true }));

      await axios.post('http://localhost:8000/api/confirm-application/', {
        student_id: studentId,
        room_number: roomNumber
      });

      try {
        await axios.post('http://localhost:8000/api/send-email/', {
          student_id: studentId,
          room_number: roomNumber,
          name,
          email,
          password,
          is_confirmed: true,
          message: `Hey there!, Thank you for your application. Your student id is ${studentId} and your password is ${password}. Your application has been confirmed and your room number is ${roomNumber}. Please login to the portal to view your room number.`
        });   
      } catch (error) {
        console.error('Error sending email:', error);
      }

      alert('Student confirmed and moved to student table!');
      setApplications(prev => prev.filter(app => app.student_id !== studentId));
    } catch (error) {
      console.error('Error confirming student:', error);
      alert('Failed to confirm application. ' + error);
    } finally {
      setActionLoading(prev => ({ ...prev, [studentId]: false }));
    }
  };

  const handleReject = async (studentId, name, email) => {
    if (actionLoading[studentId]) return;

    try {
      setActionLoading(prev => ({ ...prev, [studentId]: true }));

      await axios.post('http://localhost:8000/api/reject-application/', {
        student_id: studentId,
      });
      alert('Application rejected and deleted.');
      setApplications(prev => prev.filter(app => app.student_id !== studentId));

      try {
        await axios.post('http://localhost:8000/api/send-email/', {
          student_id: studentId,
          name,
          email,
          is_confirmed: false,
          message: 'Hey there! Thank you for your application. Your application has been rejected. Please try again later.'
        });
      } catch (error) {
        console.error('Error sending email:', error);
      }
            
    } catch (error) {
      console.error('Error rejecting application:', error);
      alert('Failed to reject application.');
    } finally {
      setActionLoading(prev => ({ ...prev, [studentId]: false }));
    }
  };

  return (
    <AdminLayout>
      <div className="container-fluid">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
              <div className="d-flex align-items-center mb-3 mb-md-0">
                <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                  <i className="fas fa-file-alt text-primary fs-3"></i>
                </div>
                <div>
                  <h2 className="mb-1 fw-bold text-primary fs-3 fs-md-2">New Applications</h2>
                  <p className="text-muted mb-0 small">Manage student applications and room assignments</p>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <span className="badge bg-primary fs-6 px-3 py-2">
                  <i className="fas fa-users me-1"></i>
                  {applications.length} Applications
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-5">
            <div className="bg-light rounded-3 p-5">
              <i className="fas fa-inbox text-muted fs-1 mb-3"></i>
              <h4 className="text-muted">No New Applications</h4>
              <p className="text-muted">All applications have been processed or there are no pending applications.</p>
            </div>
          </div>
        ) : (
          <div className="row">
            {applications.map(app => (
              <div key={app.student_id} className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-4">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-header bg-gradient text-white" 
                       style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                    <div className="d-flex justify-content-between align-items-center">
                      <h6 className="mb-0 fw-bold">
                        <i className="fas fa-user me-2"></i>
                        {app.name}
                      </h6>
                      <span className="badge bg-light text-dark">ID: {app.student_id}</span>
                    </div>
                  </div>
                  
                  <div className="card-body">
                    <div className="row mb-3">
                      <div className="col-4 text-center">
                        <img
                          src={`http://localhost:8000${app.student_photo}`}
                          alt="Student"
                          className="img-fluid rounded-circle border"
                          style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                        />
                      </div>
                      <div className="col-8">
                        <div className="mb-2">
                          <small className="text-muted">Email</small>
                          <div className="fw-semibold text-truncate small">{app.email}</div>
                        </div>
                        <div className="mb-2">
                          <small className="text-muted">Phone</small>
                          <div className="fw-semibold small">{app.phone}</div>
                        </div>
                        <div className="mb-2">
                          <small className="text-muted">12th Percentage</small>
                          <div className="fw-semibold">
                            <span className="badge bg-success">{app.percentage_12th}%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <small className="text-muted">Documents</small>
                        <div>
                          <a
                            href={`http://localhost:8000${app.result_file}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-outline-primary btn-sm"
                          >
                            <i className="fas fa-file-pdf me-1"></i>
                            View Result
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-semibold">
                        <i className="fas fa-bed me-1"></i>
                        Assign Room
                      </label>
                      <select
                        className="form-select form-select-sm"
                        onClick={() => fetchAvailableRooms(app.student_id)}
                        onChange={(e) => handleRoomChange(app.student_id, e.target.value)}
                        value={selectedRooms[app.student_id] || ''}
                      >
                        <option value="">Select Room</option>
                        {roomOptions[app.student_id]?.map(room => (
                          <option key={room.room_number} value={room.room_number}>
                            Room {room.room_number} (Vacancy: {room.vacancy})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="d-grid gap-2">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleConfirm(app.student_id, app.name, app.email, app.password)}
                        disabled={!selectedRooms[app.student_id] || actionLoading[app.student_id]}
                      >
                        {actionLoading[app.student_id] ? 'Processing...' : (
                          <>
                            <i className="fas fa-check me-1"></i>
                            Confirm Application
                          </>
                        )}
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleReject(app.student_id, app.name, app.email)}
                        disabled={actionLoading[app.student_id]}
                      >
                        {actionLoading[app.student_id] ? 'Processing...' : (
                          <>
                            <i className="fas fa-times me-1"></i>
                            Reject Application
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default NewApplications;
