import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

const AdminRoomRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:8000/api/room-change-requests/');
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch room change requests. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (studentId, newRoomNumber, action) => {
    try {
      await axios.post('http://localhost:8000/api/handle-room-change/', {
        student_id: studentId,
        new_room_number: newRoomNumber,
        action: action
      });
      
      // Show success message
      const actionText = action === 'accept' ? 'accepted' : 'rejected';
      alert(`Room change request ${actionText} successfully!`);
      
      fetchRequests();  // refresh list
    } catch (err) {
      console.error(err);
      alert('Error processing request. Please try again.');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <AdminLayout>
      <div className="container-fluid">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
              <div className="d-flex align-items-center mb-3 mb-md-0">
                <div className="bg-info bg-opacity-10 rounded-circle p-3 me-3">
                  <i className="fas fa-exchange-alt text-info fs-3"></i>
                </div>
                <div>
                  <h2 className="mb-1 fw-bold text-info fs-3 fs-md-2">Room Change Requests</h2>
                  <p className="text-muted mb-0 small">Review and manage student room change requests</p>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <span className="badge bg-info fs-6 px-3 py-2">
                  <i className="fas fa-clock me-1"></i>
                  {requests.length} Pending Requests
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-info" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading room change requests...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger d-flex align-items-center">
            <i className="fas fa-exclamation-triangle me-2"></i>
            {error}
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-5">
            <div className="bg-light rounded-3 p-5">
              <i className="fas fa-check-circle text-success fs-1 mb-3"></i>
              <h4 className="text-success">No Pending Requests</h4>
              <p className="text-muted">All room change requests have been processed or there are no pending requests.</p>
            </div>
          </div>
        ) : (
          <div className="row">
            {requests.map((req, index) => (
              <div key={req.id} className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-4">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-header text-white fw-bold" 
                       style={{
                         background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                         padding: '16px 24px',
                         border: 'none'
                       }}>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center">
                        <i className="fas fa-user-graduate me-2"></i>
                        <h6 className="mb-0 fw-bold">Request #{index + 1}</h6>
                      </div>
                      <span className="badge bg-warning">Pending</span>
                    </div>
                  </div>
                  
                  <div className="card-body">
                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-user text-primary"></i>
                        </div>
                        <div className="flex-grow-1">
                          <small className="text-muted">Student ID</small>
                          <div className="fw-semibold text-break">{req.student_id}</div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-success bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-bed text-success"></i>
                        </div>
                        <div className="flex-grow-1">
                          <small className="text-muted">Requested Room</small>
                          <div className="fw-semibold">
                            <span className="badge bg-success fs-6">Room {req.requested_room_number}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                          <i className="fas fa-calendar text-info"></i>
                        </div>
                        <div className="flex-grow-1">
                          <small className="text-muted">Request Date</small>
                          <div className="fw-semibold small">{formatDate(req.date)}</div>
                        </div>
                      </div>
                    </div>

                    <div className="d-grid gap-2">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleAction(req.student_id, req.requested_room_number, 'accept')}
                      >
                        <i className="fas fa-check me-1"></i>
                        Accept Request
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleAction(req.student_id, req.requested_room_number, 'reject')}
                      >
                        <i className="fas fa-times me-1"></i>
                        Reject Request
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

export default AdminRoomRequests;
