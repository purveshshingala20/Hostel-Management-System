import React, { useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

const UpdateStudent = () => {
  const [studentId, setStudentId] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);

  const handleSearch = async () => {
    if (!studentId.trim()) {
      setMessage('Please enter a student ID');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
      const res = await axios.get(`http://localhost:8000/api/find-student/?student_id=${studentId}`);
      setStudentData(res.data);
    } catch (err) {
      setStudentData(null);
      setMessage(err.response?.data?.error || 'Student not found. Please check the ID and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setStudentData({ ...studentData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    if (!studentData) return;

    try {
      setUpdating(true);

      // Only send editable fields to avoid 400 errors
      const updatePayload = {
        name: studentData.name,
        email: studentData.email,
        phone: studentData.phone,
        room_number: studentData.room_number,
        percentage_12th: studentData.percentage_12th,
        password: studentData.password,
        fee_status: studentData.fee_status,
      };

      await axios.put(`http://localhost:8000/api/update-student/${studentId}/`, updatePayload);
      setMessage('Student updated successfully!');
    } catch (err) {
      setMessage('Update failed. Please try again. ' + (err.response?.data?.error || err.message));
    } finally {
      setUpdating(false);
    }
  };

  return (
    <AdminLayout>
      <div className="container-fluid">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex align-items-center">
              <div className="bg-warning bg-opacity-10 rounded-circle p-3 me-3">
                <i className="fas fa-edit text-warning fs-3"></i>
              </div>
              <div>
                <h2 className="mb-1 fw-bold text-warning fs-3 fs-md-2">Update Student Details</h2>
                <p className="text-muted mb-0 small">Search and update student information</p>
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
                }}
              >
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
                     value={studentId}
                     onChange={(e) => setStudentId(e.target.value)}
                     placeholder="Enter Student ID"
                     className="form-control"
                   />
                  <button className="btn btn-primary" onClick={handleSearch} disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Searching...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-search me-1"></i>
                        Search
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
              <div
                className={`alert ${
                  message.includes('successfully') ? 'alert-success' : 'alert-danger'
                } d-flex align-items-center`}
              >
                <i
                  className={`fas ${
                    message.includes('successfully') ? 'fa-check-circle' : 'fa-exclamation-triangle'
                  } me-2`}
                ></i>
                {message}
              </div>
            </div>
          </div>
        )}

        {/* Student Data Form */}
        {studentData && (
          <div className="row">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div
                  className="card-header text-white fw-bold"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '16px 24px',
                    border: 'none'
                  }}
                >
                  <h5 className="mb-0">
                    <i className="fas fa-user-edit me-2"></i>
                    Update Student Information
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    {/* Student Photo */}
                    <div className="col-lg-3 col-md-4 col-sm-12 text-center mb-4">
                      <div className="bg-light rounded-3 p-3">
                        <img
                          src={`http://localhost:8000/${studentData.student_photo}`}
                          alt="Student"
                          className="img-fluid rounded-circle border shadow-sm"
                          style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                        />
                        <div className="mt-2">
                          <small className="text-muted">Student Photo</small>
                        </div>
                      </div>
                    </div>

                    {/* Form Fields */}
                    <div className="col-lg-9 col-md-8 col-sm-12">
                      <div className="row">
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <label className="form-label fw-semibold">
                            <i className="fas fa-user me-1"></i>
                            Full Name
                          </label>
                          <input
                            name="name"
                            value={studentData.name || ''}
                            onChange={handleChange}
                            className="form-control"
                          />
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <label className="form-label fw-semibold">
                            <i className="fas fa-envelope me-1"></i>
                            Email Address
                          </label>
                          <input
                            name="email"
                            value={studentData.email || ''}
                            onChange={handleChange}
                            className="form-control"
                          />
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <label className="form-label fw-semibold">
                            <i className="fas fa-phone me-1"></i>
                            Phone Number
                          </label>
                          <input
                            name="phone"
                            value={studentData.phone || ''}
                            onChange={handleChange}
                            className="form-control"
                          />
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <label className="form-label fw-semibold">
                            <i className="fas fa-bed me-1"></i>
                            Room Number
                          </label>
                          <input
                            name="room_number"
                            value={studentData.room_number || ''}
                            onChange={handleChange}
                            className="form-control"
                          />
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <label className="form-label fw-semibold">
                            <i className="fas fa-percentage me-1"></i>
                            12th Percentage
                          </label>
                          <input
                            name="percentage_12th"
                            value={studentData.percentage_12th || ''}
                            onChange={handleChange}
                            className="form-control"
                          />
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <label className="form-label fw-semibold">
                            <i className="fas fa-lock me-1"></i>
                            Password
                          </label>
                          <input
                            name="password"
                            value={studentData.password || ''}
                            onChange={handleChange}
                            className="form-control"
                          />
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <label className="form-label fw-semibold">
                            <i className="fas fa-credit-card me-1"></i>
                            Fee Status
                          </label>
                          <select
                            name="fee_status"
                            value={studentData.fee_status || 'pending'}
                            onChange={handleChange}
                            className="form-select"
                          >
                            <option value="pending">Pending</option>
                            <option value="paid">Paid</option>
                            <option value="partial">Partial</option>
                          </select>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mb-3">
                          <label className="form-label fw-semibold">
                            <i className="fas fa-calendar me-1"></i>
                            Admission Date
                          </label>
                          <input
                            name="date"
                            value={studentData.date || ''}
                            readOnly
                            className="form-control-plaintext bg-light"
                          />
                        </div>
                      </div>

                      {/* Documents Section */}
                      <div className="row mt-3">
                        <div className="col-12">
                          <div className="bg-light rounded-3 p-3">
                            <h6 className="fw-semibold mb-3">
                              <i className="fas fa-file-alt me-2"></i>
                              Documents
                            </h6>
                            <div className="d-flex gap-3">
                              <a
                                href={`http://localhost:8000/${studentData.result_file}`}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-outline-primary btn-sm"
                              >
                                <i className="fas fa-file-pdf me-1"></i>
                                View 12th Result
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Update Button */}
                      <div className="row mt-4">
                        <div className="col-12">
                          <button
                            className="btn btn-success btn-lg px-4"
                            onClick={handleUpdate}
                            disabled={updating}
                          >
                            {updating ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Updating...
                              </>
                            ) : (
                              <>
                                <i className="fas fa-save me-2"></i>
                                Update Student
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
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default UpdateStudent;
