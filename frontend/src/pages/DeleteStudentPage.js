// DeleteStudentPage.js

import React, { useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

const DeleteStudentPage = () => {
  const [studentId, setStudentId] = useState('');
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const findStudent = async () => {
    if (!studentId.trim()) {
      setMessage('Please enter a student ID');
      return;
    }
    
    try {
      setLoading(true);
      setMessage('');
      const response = await axios.get(`http://localhost:8000/api/find-student/?student_id=${studentId}`);
      setStudent(response.data);
    } catch (error) {
      setStudent(null);
      setMessage('Student not found. Please check the ID and try again.');
    } finally {
      setLoading(false);
    }
  };

  const deleteStudent = async () => {
    try {
      setDeleting(true);
      await axios.delete(`http://localhost:8000/api/delete-student/${studentId}/`);
      setMessage('Student deleted successfully');
      setStudent(null);
      setStudentId('');
    } catch (error) {
      setMessage('Failed to delete student. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="container-fluid">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex align-items-center">
              <div className="bg-danger bg-opacity-10 rounded-circle p-3 me-3">
                <i className="fas fa-trash-alt text-danger fs-3"></i>
              </div>
              <div>
                <h2 className="mb-1 fw-bold text-danger fs-3 fs-md-2">Delete Student</h2>
                <p className="text-muted mb-0 small">Remove student from the system</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="row mb-4">
          <div className="col-lg-8 col-xl-6 col-md-10 col-sm-12">
            <div className="card shadow-sm border-0">
              <div
               className="card-header text-white fw-bold" 
                   style={{
                     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                     padding: '16px 24px',
                     border: 'none'
                   }}>
                <h5 className="mb-0">
                  <i className="fas fa-search me-2"></i>
                  Search Student
                </h5>
              </div>
              <div className="card-body">
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="fas fa-user"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Student ID"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                  />
                  <button 
                    className="btn btn-primary" 
                    onClick={findStudent}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Searching...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-search me-1"></i>
                        Find
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Message Display */}
        {message && (
          <div className="row mb-4">
            <div className="col-12">
              <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-danger'} d-flex align-items-center`}>
                <i className={`fas ${message.includes('successfully') ? 'fa-check-circle' : 'fa-exclamation-triangle'} me-2`}></i>
                {message}
              </div>
            </div>
          </div>
        )}

        {/* Student Information */}
        {student && (
          <div className="row">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-header bg-gradient text-white" 
                     style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                  <h5 className="mb-0">
                    <i className="fas fa-user-times me-2"></i>
                    Student Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    {/* Student Photo */}
                    <div className="col-lg-4 col-md-5 col-sm-12 text-center mb-4">
                      <div className="bg-light rounded-3 p-3">
                        <img
                          src={`http://localhost:8000${student.student_photo}`}
                          alt="Student"
                          className="img-fluid rounded-circle border shadow-sm"
                          style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                        />
                        <div className="mt-3">
                          <h5 className="fw-bold text-primary">{student.name}</h5>
                          <span className="badge bg-secondary">ID: {student.student_id}</span>
                        </div>
                      </div>
                    </div>

                    {/* Student Details */}
                    <div className="col-lg-8 col-md-7 col-sm-12">
                      <div className="row">
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                              <i className="fas fa-envelope text-primary"></i>
                            </div>
                            <div className="flex-grow-1">
                              <small className="text-muted">Email</small>
                              <div className="fw-semibold text-break small">{student.email}</div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <div className="bg-success bg-opacity-10 rounded-circle p-2 me-2">
                              <i className="fas fa-phone text-success"></i>
                            </div>
                            <div className="flex-grow-1">
                              <small className="text-muted">Phone</small>
                              <div className="fw-semibold small">{student.phone}</div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <div className="bg-info bg-opacity-10 rounded-circle p-2 me-2">
                              <i className="fas fa-bed text-info"></i>
                            </div>
                            <div className="flex-grow-1">
                              <small className="text-muted">Room Number</small>
                              <div className="fw-semibold">
                                <span className="badge bg-info">{student.room_number}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <div className="bg-warning bg-opacity-10 rounded-circle p-2 me-2">
                              <i className="fas fa-percentage text-warning"></i>
                            </div>
                            <div className="flex-grow-1">
                              <small className="text-muted">12th Percentage</small>
                              <div className="fw-semibold">
                                <span className="badge bg-warning">{student.percentage_12th}%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <div className="bg-dark bg-opacity-10 rounded-circle p-2 me-2">
                              <i className="fas fa-credit-card text-dark"></i>
                            </div>
                            <div className="flex-grow-1">
                              <small className="text-muted">Fee Status</small>
                              <div className="fw-semibold">
                                <span className={`badge ${student.fee_status === 'paid' ? 'bg-success' : 'bg-warning'}`}>
                                  {student.fee_status}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <div className="bg-secondary bg-opacity-10 rounded-circle p-2 me-2">
                              <i className="fas fa-calendar text-secondary"></i>
                            </div>
                            <div className="flex-grow-1">
                              <small className="text-muted">Admission Date</small>
                              <div className="fw-semibold small">{student.date}</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Warning Message */}
                      <div className="alert alert-warning d-flex align-items-center mt-3">
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        <div>
                          <strong>Warning:</strong> This action cannot be undone. All student data will be permanently deleted.
                        </div>
                      </div>

                                             {/* Delete Button */}
                       <div className="mt-4">
                         <button 
                           className="btn btn-danger btn-lg px-4" 
                           onClick={deleteStudent}
                           disabled={deleting}
                         >
                           {deleting ? (
                             <>
                               <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                               Deleting...
                             </>
                           ) : (
                             <>
                               <i className="fas fa-trash-alt me-2"></i>
                               Delete Student
                             </>
                           )}
                         </button>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        
      </div>
    </AdminLayout>
  );
};

export default DeleteStudentPage;
