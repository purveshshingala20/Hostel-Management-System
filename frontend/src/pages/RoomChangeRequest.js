import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserNavbar from '../components/UserNavbar';
import Footer from '../components/Footer';

const RoomChangeRequest = () => {
  const studentId = localStorage.getItem('student_id');
  const [currentRoom, setCurrentRoom] = useState('');
  const [availableRooms, setAvailableRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState('');
  const [requestStatus, setRequestStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch current student info
  useEffect(() => {
    const fetchStudentInfo = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/find-student/?student_id=${studentId}`);
        setCurrentRoom(res.data.room_number || 'N/A');
      } catch (err) {
        console.error(err);
        setError('Failed to fetch student info.');
      }
    };

    if (studentId) {
      fetchStudentInfo();
    }
  }, [studentId]);

  // Fetch available rooms
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/available-rooms/');
        // Filter out the current room from available rooms
        const filteredRooms = res.data.filter(room => room.room_number !== currentRoom);
        setAvailableRooms(filteredRooms);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch available rooms.');
      }
    };

    // Only fetch rooms after we have the current room info
    if (currentRoom) {
      fetchRooms();
    }
  }, [currentRoom]);

  const handleRoomChange = (e) => {
    setSelectedRoom(e.target.value);
  };

  const handleSubmitRequest = async () => {
    if (!selectedRoom) {
      setError('Please select a room.');
      return;
    }

    setLoading(true);
    setError('');
    setRequestStatus('');

    try {
      await axios.post('http://localhost:8000/api/request-room-change/', {
        student_id: studentId,
        requested_room_number: selectedRoom,
      });

      setRequestStatus('Room change request submitted successfully.');
      setSelectedRoom('');
    } catch (err) {
      console.error(err);
      setError('Failed to submit room change request.');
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
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                    <i className="fas fa-exchange-alt text-primary fs-3"></i>
                  </div>
                  <div>
                    <h2 className="mb-1 fw-bold text-primary">Room Change Request</h2>
                    <p className="text-muted mb-0">Request a room change to better suit your needs</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-header text-white" 
                   style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
                <h5 className="mb-0">
                  <i className="fas fa-bed me-2"></i>
                  Room Change Application
                </h5>
              </div>
              <div className="card-body p-4">
                {error && (
                  <div className="alert alert-danger d-flex align-items-center">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    {error}
                  </div>
                )}

                {requestStatus && (
                  <div className="alert alert-success d-flex align-items-center">
                    <i className="fas fa-check-circle me-2"></i>
                    {requestStatus}
                  </div>
                )}

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">
                      <i className="fas fa-home me-1"></i>
                      Your Current Room
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-bed"></i>
                      </span>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={currentRoom} 
                        disabled 
                      />
                    </div>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="roomSelect" className="form-label fw-semibold">
                      <i className="fas fa-arrow-right me-1"></i>
                      Select New Room
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-door-open"></i>
                      </span>
                      <select
                        className="form-select"
                        id="roomSelect"
                        value={selectedRoom}
                        onChange={handleRoomChange}
                      >
                        <option value="">-- Select Room --</option>
                        {availableRooms.map(room => (
                          <option key={room.room_number} value={room.room_number}>
                            Room {room.room_number} (Vacancy: {room.vacancy})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="d-grid gap-2 mt-4">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleSubmitRequest}
                    disabled={loading || !selectedRoom}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Submitting Request...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane me-2"></i>
                        Submit Room Change Request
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
                      Room change requests are processed within 2-3 business days
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-check text-success me-2"></i>
                      You will be notified via email once your request is approved or rejected
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-exclamation text-info me-2"></i>
                      Please ensure all dues are cleared before requesting a room change
                    </li>
                    <li>
                      <i className="fas fa-phone text-primary me-2"></i>
                      Contact the admin office for urgent room change requests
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

export default RoomChangeRequest;
