import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Login = () => {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Add 2-second delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const response = await axios.post('http://localhost:8000/api/login/', { id, password });
      const data = response.data;

      console.log("Login Response:", data); // Debug: check what backend sends

      if (data.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (data.role === 'student') {
        // Ensure proper key and value stored
        const studentId = data.student_id || data.id || id; // fallback logic
        localStorage.setItem('student_id', studentId);
        navigate('/student-dashboard');
      } else {
        setError('Invalid role received.');
      }

    } catch (err) {
      console.error("Login Error:", err);
      setError('Invalid ID or Password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      
      <div className="container" style={{ marginTop: '76px' }}>
        <div className="row mb-4">
          <div className="col-12">
            <div className="text-center mb-4">
              <h2 className="mt-3 mb-2">CampusHeaven</h2>
              <p className="text-muted">Student Login Portal</p>
            </div>  
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8 col-sm-10">
            <div className="card border-0 shadow-sm">
              <div className="card-header text-white fw-bold" 
                   style={{
                     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                     padding: '16px 24px',
                     border: 'none'
                   }}>
                <h5 className="mb-0 text-white">
                  <i className="fas fa-user-lock me-2"></i>
                  Login to Your Account
                </h5>
              </div>
              <div className="card-body p-4">
                {error && (
                  <div className="alert alert-danger d-flex align-items-center">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    {error}
                  </div>
                )}

                <form onSubmit={handleLogin}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <i className="fas fa-id-card me-1"></i>
                      Student ID / Username
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-id-card"></i>
                      </span>
                      <input
                        type="text"
                        id="id"
                        className="form-control"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        placeholder="Enter your student ID or username"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <i className="fas fa-lock me-1"></i>
                      Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-lock"></i>
                      </span>
                      <input
                        type="password"
                        id="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                      />
                    </div>
                  </div>

                  <div className="d-grid gap-2 mb-4">
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Signing In...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-sign-in-alt me-2"></i>
                          Sign In
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Information Section */}
                <div className="mt-4 p-3 bg-light rounded-3">
                  <h6 className="fw-bold mb-3">
                    <i className="fas fa-info-circle me-2"></i>
                    Login Information
                  </h6>
                  <ul className="list-unstyled text-muted">
                    <li className="mb-2">
                      <i className="fas fa-user-graduate text-primary me-2"></i>
                      Use your student ID or assigned username
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-shield-alt text-success me-2"></i>
                      Your password is case-sensitive
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-question-circle text-info me-2"></i>
                      Contact admin if you forgot your credentials
                    </li>
                    <li>
                      <i className="fas fa-phone text-warning me-2"></i>
                      Support: +1 (555) 123-4567
                    </li>
                  </ul>
                </div>

                {/* Quick Links */}
                <div className="mt-4 text-center">
                  <p className="text-muted mb-3">Don't have an account yet?</p>
                  <div className="d-flex gap-3 justify-content-center flex-wrap">
                    <Link to="/admission" className="btn btn-outline-success btn-sm">
                      <i className="fas fa-user-plus me-1"></i>
                      Apply for Admission
                    </Link>
                    <Link to="/about" className="btn btn-outline-info btn-sm">
                      <i className="fas fa-info-circle me-1"></i>
                      Learn About Us
                    </Link>
                    <Link to="/facilities" className="btn btn-outline-primary btn-sm">
                      <i className="fas fa-star me-1"></i>
                      View Facilities
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div className="row mt-4">
              <div className="col-12">
                <div className="card border-0 shadow-sm">
                  <div className="card-body text-center">
                    <h6 className="fw-bold mb-3">What You Can Do After Login</h6>
                    <div className="row g-3">
                      <div className="col-md-4">
                        <div className="d-flex align-items-center">
                          <div className="bg-primary rounded-circle p-2 me-2">
                            <i className="fas fa-tachometer-alt text-white"></i>
                          </div>
                          <small className="fw-semibold">Dashboard</small>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="d-flex align-items-center">
                          <div className="bg-success rounded-circle p-2 me-2">
                            <i className="fas fa-exchange-alt text-white"></i>
                          </div>
                          <small className="fw-semibold">Room Change</small>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="d-flex align-items-center">
                          <div className="bg-warning rounded-circle p-2 me-2">
                            <i className="fas fa-exclamation-triangle text-white"></i>
                          </div>
                          <small className="fw-semibold">Complaints</small>
                        </div>
                      </div>
                    </div>
                  </div>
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

export default Login;
