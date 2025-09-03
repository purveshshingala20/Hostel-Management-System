// src/pages/FindStudentPage.jsx
import React, { useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

const FindStudentPage = () => {
  const [studentId, setStudentId] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [student, setStudent] = useState(null);
  const [studentsInRoom, setStudentsInRoom] = useState([]);
  const [errorID, setErrorID] = useState('');
  const [errorRoom, setErrorRoom] = useState('');
  const [loadingID, setLoadingID] = useState(false);
  const [loadingRoom, setLoadingRoom] = useState(false);
  const [hasSearchedRoom, setHasSearchedRoom] = useState(false);

  const handleSearchByID = async () => {
    if (!studentId.trim()) {
      setErrorID('Please enter a student ID');
      return;
    }
    
    try {
      setLoadingID(true);
      setErrorID('');
      const res = await axios.get(`http://localhost:8000/api/find-student/?student_id=${studentId}`);
      setStudent(res.data);
    } catch (err) {
      setStudent(null);
      setErrorID(err.response?.data?.error || 'Student not found. Please check the ID and try again.');
    } finally {
      setLoadingID(false);
    }
  };

  const handleSearchByRoom = async () => {
    if (!roomNumber.trim()) {
      setErrorRoom('Please enter a room number');
      return;
    }
    
    try {
      setLoadingRoom(true);
      setErrorRoom('');
      setHasSearchedRoom(true);
      const res = await axios.get(`http://localhost:8000/api/find-by-room/?room_number=${roomNumber}`);
      
      if (res.data.length === 0) {
        setStudentsInRoom([]);
        setErrorRoom(`No students found in Room ${roomNumber}. This room might be empty or the room number doesn't exist.`);
      } else {
        setStudentsInRoom(res.data);
        setErrorRoom(''); // Clear any previous errors
      }
    } catch (err) {
      setStudentsInRoom([]);
      setErrorRoom(err.response?.data?.error || `No students found in Room ${roomNumber}. Please check the room number and try again.`);
    } finally {
      setLoadingRoom(false);
    }
  };

  return (
    <AdminLayout>
      <div className="container-fluid">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                <i className="fas fa-search text-primary fs-3"></i>
              </div>
              <div>
                <h2 className="mb-1 fw-bold text-primary fs-3 fs-md-2">Find Student</h2>
                <p className="text-muted mb-0 small">Search for students by ID or room number</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search by Student ID - Full Width */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card shadow-sm border-0">
                             <div className="card-header text-white fw-bold" 
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      padding: '16px 24px',
                      border: 'none'
                    }}>
                <h5 className="mb-0">
                  <i className="fas fa-id-card me-2"></i>
                  Search by Student ID
                </h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-lg-4 col-md-6 col-sm-12 mb-3">
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Student ID</label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <i className="fas fa-user"></i>
                        </span>
                                                 <input
                           type="text"
                           placeholder="Enter Student ID"
                           className="form-control"
                           value={studentId}
                           onChange={(e) => setStudentId(e.target.value)}
                         />
                        <button 
                          onClick={handleSearchByID} 
                          className="btn btn-primary"
                          disabled={loadingID}
                        >
                          {loadingID ? (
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
                    
                    {errorID && (
                      <div className="alert alert-danger d-flex align-items-center">
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        {errorID}
                      </div>
                    )}
                  </div>
                  
                  <div className="col-lg-8 col-md-6 col-sm-12">
                    {student && (
                      <div className="card bg-light border-0">
                        <div className="card-body">
                          <div className="row">
                            {/* Student Photo */}
                            <div className="col-md-4 col-sm-12 text-center mb-3">
                              <img
                                src={`http://localhost:8000${student.student_photo}`}
                                alt="Student"
                                className="img-fluid rounded-circle border shadow-sm"
                                style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                              />
                              <div className="mt-3">
                                <h5 className="fw-bold text-primary mb-2">{student.name}</h5>
                              </div>
                            </div>
                            
                            {/* Student Details */}
                            <div className="col-md-8 col-sm-12">
                              <h6 className="fw-bold text-primary mb-3 border-bottom pb-2">Complete Student Information</h6>
                              
                              {/* Personal Information */}
                              <div className="row mb-3">
                                <div className="col-12">
                                  <h6 className="text-muted mb-2 small">
                                    <i className="fas fa-user me-2"></i>Personal Information
                                  </h6>
                                </div>
                                <div className="col-md-6 col-sm-12 mb-2">
                                  <small className="text-muted d-block">Full Name</small>
                                  <div className="fw-semibold text-dark small">{student.name}</div>
                                </div>
                                <div className="col-md-6 col-sm-12 mb-2">
                                  <small className="text-muted d-block">Student ID</small>
                                  <div className="fw-semibold text-dark">
                                    <span className="badge bg-primary">{student.student_id}</span>
                                  </div>
                                </div>
                                <div className="col-md-6 col-sm-12 mb-2">
                                  <small className="text-muted d-block">Password</small>
                                  <div className="fw-semibold text-dark">
                                    <span className="badge bg-info">{student.password}</span>
                                  </div>
                                </div>
                                <div className="col-md-6 col-sm-12 mb-2">
                                  <small className="text-muted d-block">Date of Admission</small>
                                  <div className="fw-semibold text-dark small">{student.date}</div>
                                </div>
                              </div>

                              {/* Contact Information */}
                              <div className="row mb-3">
                                <div className="col-12">
                                  <h6 className="text-muted mb-2 small">
                                    <i className="fas fa-address-book me-2"></i>Contact Information
                                  </h6>
                                </div>
                                <div className="col-md-6 col-sm-12 mb-2">
                                  <small className="text-muted d-block">Email Address</small>
                                  <div className="fw-semibold text-dark text-break small">{student.email}</div>
                                </div>
                                <div className="col-md-6 col-sm-12 mb-2">
                                  <small className="text-muted d-block">Phone Number</small>
                                  <div className="fw-semibold text-dark small">{student.phone}</div>
                                </div>
                              </div>

                              {/* Academic & Room Information */}
                              <div className="row mb-3">
                                <div className="col-12">
                                  <h6 className="text-muted mb-2 small">
                                    <i className="fas fa-graduation-cap me-2"></i>Academic & Room Details
                                  </h6>
                                </div>
                                <div className="col-md-6 col-sm-12 mb-2">
                                  <small className="text-muted d-block">12th Percentage</small>
                                  <div className="fw-semibold text-dark">
                                    <span className="badge bg-info fs-6">{student.percentage_12th}%</span>
                                  </div>
                                </div>
                                <div className="col-md-6 col-sm-12 mb-2">
                                  <small className="text-muted d-block">Room Number</small>
                                  <div className="fw-semibold text-dark">
                                    <span className="badge bg-success fs-6">{student.room_number}</span>
                                  </div>
                                </div>
                                <div className="col-md-6 col-sm-12 mb-2">
                                  <small className="text-muted d-block">Fee Status</small>
                                  <div className="fw-semibold text-dark">
                                    <span className={`badge ${student.fee_status === 'Paid' ? 'bg-success' : 'bg-warning'} fs-6`}>
                                      {student.fee_status}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Documents */}
                              <div className="row">
                                <div className="col-12">
                                  <h6 className="text-muted mb-2 small">
                                    <i className="fas fa-file-alt me-2"></i>Documents
                                  </h6>
                                  <div className="d-flex gap-2 flex-wrap">
                                    <a
                                      href={`http://localhost:8000${student.result_file}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="btn btn-outline-primary btn-sm"
                                    >
                                      <i className="fas fa-file-pdf me-1"></i>
                                      View Result File
                                    </a>
                                    <a
                                      href={`http://localhost:8000${student.student_photo}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="btn btn-outline-info btn-sm"
                                    >
                                      <i className="fas fa-image me-1"></i>
                                      View Photo
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search by Room Number - Full Width */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-header text-white fw-bold" 
                     style={{
                       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                       padding: '16px 24px',
                       border: 'none'
                     }}>
                  <h5 className="mb-0">
                    <i className="fas fa-bed me-2"></i>
                    Search by Room Number
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-lg-3 col-md-4 col-sm-12 mb-3">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">Room Number</label>
                        <div className="input-group">
                          <span className="input-group-text">
                            <i className="fas fa-home"></i>
                          </span>
                                                     <input
                             type="text"
                             placeholder="Enter Room Number"
                             className="form-control"
                             value={roomNumber}
                             onChange={(e) => setRoomNumber(e.target.value)}
                           />
                          <button 
                            onClick={handleSearchByRoom} 
                            className="btn btn-primary"
                            disabled={loadingRoom}
                          >
                            {loadingRoom ? (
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
                      
                      {errorRoom && (
                        <div className="alert alert-danger d-flex align-items-center">
                          <i className="fas fa-exclamation-triangle me-2"></i>
                          {errorRoom}
                        </div>
                      )}
                      
                      {/* Show message when no students found but search was successful */}
                      {!errorRoom && studentsInRoom.length === 0 && roomNumber && !loadingRoom && hasSearchedRoom && (
                        <div className="alert alert-info d-flex align-items-center">
                          <i className="fas fa-info-circle me-2"></i>
                          No students found in Room {roomNumber}. This room appears to be empty.
                        </div>
                      )}
                    </div>
                    
                    <div className="col-lg-9 col-md-8 col-sm-12">
                      {studentsInRoom.length > 0 && (
                        <div>
                          <div className="d-flex align-items-center mb-3">
                            <h6 className="mb-0 me-2">Students in Room {roomNumber}</h6>
                            <span className="badge bg-primary">{studentsInRoom.length}</span>
                          </div>
                          <div className="row">
                            {studentsInRoom.map((student, index) => (
                              <div key={index} className="col-lg-6 col-md-12 mb-3">
                                <div className="card bg-light border-0">
                                  <div className="card-body p-3">
                                    <div className="d-flex align-items-center">
                                      <img
                                        src={`http://localhost:8000${student.student_photo}`}
                                        alt="Student"
                                        className="rounded-circle me-3"
                                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                                      />
                                      <div className="flex-grow-1">
                                        <h6 className="mb-1 fw-semibold">{student.name}</h6>
                                        <div className="d-flex flex-wrap gap-2">
                                          <small className="text-muted">ID: {student.student_id}</small>
                                          <small className="text-muted">•</small>
                                          <small className="text-muted text-truncate">{student.email}</small>
                                          <small className="text-muted">•</small>
                                          <small className="text-muted">{student.phone}</small>
                                        </div>
                                      </div>
                                      <div className="text-end">
                                        <span className={`badge ${student.fee_status === 'Paid' ? 'bg-success' : 'bg-warning'}`}>
                                          {student.fee_status}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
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

export default FindStudentPage;
  