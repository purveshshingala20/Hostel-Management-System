import React, { useState } from 'react';
import axios from 'axios';
import UserNavbar from '../components/UserNavbar';
import Footer from '../components/Footer';

const Complaint = () => {
  const studentId = localStorage.getItem('student_id');
  const [complaintText, setComplaintText] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!complaintText.trim()) {
      setError('Complaint text cannot be empty.');
      return;
    }

    setError('');
    setStatus('');
    setLoading(true);

    try {
      await axios.post('http://localhost:8000/api/submit-complaint/', {
        student_id: studentId,
        complaint_text: complaintText,
      });
      setStatus('Complaint submitted successfully. We will review and respond soon.');
      setComplaintText('');
    } catch (err) {
      console.error(err);
      setError('Failed to submit complaint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <UserNavbar />
      
      <div className="container" style={{ marginTop: '76px' }}>
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            {/* Header */}
            <div className="row mb-4">
              <div className="col-12">
                <div className="d-flex align-items-center">
                  <div className="bg-warning bg-opacity-10 rounded-circle p-3 me-3">
                    <i className="fas fa-exclamation-triangle text-warning fs-3"></i>
                  </div>
                  <div>
                    <h2 className="mb-1 fw-bold text-warning">Submit Complaint</h2>
                    <p className="text-muted mb-0">Let us know about any issues or concerns you have</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-header text-white" 
                   style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                <h5 className="mb-0">
                  <i className="fas fa-comment me-2"></i>
                  Complaint Form
                </h5>
              </div>
              <div className="card-body p-4">
                {error && (
                  <div className="alert alert-danger d-flex align-items-center">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    {error}
                  </div>
                )}

                {status && (
                  <div className="alert alert-success d-flex align-items-center">
                    <i className="fas fa-check-circle me-2"></i>
                    {status}
                  </div>
                )}

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    <i className="fas fa-id-card me-1"></i>
                    Student ID
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="fas fa-user"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      value={studentId || ''}
                      disabled
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="complaintText" className="form-label fw-semibold">
                    <i className="fas fa-edit me-1"></i>
                    Complaint Details
                  </label>
                  <textarea
                    className="form-control"
                    id="complaintText"  
                    rows="6"
                    value={complaintText}
                    onChange={(e) => setComplaintText(e.target.value)}
                    placeholder="Please describe your complaint in detail. Include specific information like location, time, and any relevant details that will help us address your concern effectively..."
                  />
                  <div className="form-text">
                    <i className="fas fa-info-circle me-1"></i>
                    Be specific and provide as much detail as possible to help us resolve your issue quickly.
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <button 
                    className="btn btn-warning btn-lg"
                    onClick={handleSubmit}
                    disabled={loading || !complaintText.trim()}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Submitting Complaint...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane me-2"></i>
                        Submit Complaint
                      </>
                    )}
                  </button>
                </div>

                {/* Information Section */}
                <div className="mt-4 p-3 bg-light rounded-3">
                  <h6 className="fw-bold mb-3">
                    <i className="fas fa-info-circle me-2"></i>
                    Important Information
                  </h6>
                  <ul className="list-unstyled text-muted">
                    <li className="mb-2">
                      <i className="fas fa-clock text-warning me-2"></i>
                      Complaints are reviewed within 24-48 hours
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-exclamation text-info me-2"></i>
                      For urgent issues, please contact the admin office directly
                    </li>
                    <li>
                      <i className="fas fa-shield text-primary me-2"></i>
                      All complaints are handled confidentially
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Complaint;
