import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

const AdminComplaintPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [resolvingId, setResolvingId] = useState(null);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8000/api/complaints/');
      setComplaints(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch complaints. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsResolved = async (complaintId) => {
    if (!window.confirm('Are you sure you want to mark this complaint as resolved? This action cannot be undone.')) {
      return;
    }

    setResolvingId(complaintId);
    try {
      await axios.delete(`http://localhost:8000/api/complaints/${complaintId}/`);
      // Remove the complaint from the local state
      setComplaints(complaints.filter(complaint => complaint.id !== complaintId));
    } catch (err) {
      console.error(err);
      setError('Failed to mark complaint as resolved. Please try again.');
    } finally {
      setResolvingId(null);
    }
  };

  const getComplaintIcon = () => {
    return 'fas fa-exclamation-triangle';
  };

  return (
    <AdminLayout>
      <div className="container-fluid">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
              <div className="d-flex align-items-center mb-3 mb-md-0">
                <div className="bg-warning bg-opacity-10 rounded-circle p-3 me-3">
                  <i className="fas fa-exclamation-triangle text-warning fs-3"></i>
                </div>
                <div>
                  <h2 className="mb-1 fw-bold text-warning fs-3 fs-md-2">Student Complaints</h2>
                  <p className="text-muted mb-0 small">Review and manage student complaints</p>
                </div>
              </div>
              <div className="d-flex align-items-center">
                <span className="badge bg-warning fs-6 px-3 py-2">
                  <i className="fas fa-clipboard-list me-1"></i>
                  {complaints.length} Complaints
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading complaints...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger d-flex align-items-center">
            <i className="fas fa-exclamation-triangle me-2"></i>
            {error}
          </div>
        ) : complaints.length === 0 ? (
          <div className="text-center py-5">
            <div className="bg-light rounded-3 p-5">
              <i className="fas fa-clipboard-check text-success fs-1 mb-3"></i>
              <h4 className="text-success">No Complaints</h4>
              <p className="text-muted">Great! There are no pending complaints at the moment.</p>
            </div>
          </div>
        ) : (
          <div className="row">
            {complaints.map((complaint, index) => {
              const icon = getComplaintIcon();
              
              return (
                <div key={complaint.id || index} className="col-xl-4 col-lg-6 col-md-6 col-sm-12 mb-4">
                  <div className="card h-100 shadow-sm border-0">
                                         <div className="card-header text-white fw-bold" 
                          style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            padding: '16px 24px',
                            border: 'none'
                          }}>
                      <div className="d-flex align-items-center">
                        <i className={`${icon} me-2`}></i>
                        <h6 className="mb-0 fw-bold">Complaint #{index + 1}</h6>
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
                            <div className="fw-semibold text-break">{complaint.student_id}</div>
                          </div>
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          <i className="fas fa-comment me-1"></i>
                          Complaint Details
                        </label>
                        <div className="bg-light rounded p-3 border-start border-4 border-warning">
                          <p className="mb-0 text-dark small">{complaint.complaint_text}</p>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="d-flex align-items-center">
                          <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                            <i className="fas fa-calendar text-info"></i>
                          </div>
                          <div className="flex-grow-1">
                            <small className="text-muted">Submitted On</small>
                            <div className="fw-semibold small">
                              {new Date(complaint.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="d-grid gap-2">
                        
                        <button 
                          className="btn btn-outline-success btn-sm"
                          onClick={() => handleMarkAsResolved(complaint.id)}
                          disabled={resolvingId === complaint.id}
                        >
                          {resolvingId === complaint.id ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-1" role="status"></span>
                              Resolving...
                            </>
                          ) : (
                            <>
                              <i className="fas fa-check me-1"></i>
                              Mark as Resolved
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminComplaintPage;
