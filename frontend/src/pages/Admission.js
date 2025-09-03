// src/pages/Admission.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Admission = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    percentage_12th: ''
  });

  const [resultFile, setResultFile] = useState(null);
  const [studentPhoto, setStudentPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    data.append('result_file', resultFile);
    data.append('student_photo', studentPhoto);

    try {
      // Add 2-second delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await axios.post('http://localhost:8000/api/new-applications/add/', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', percentage_12th: '' });
      setResultFile(null);
      setStudentPhoto(null);
      e.target.reset();
    } catch (error) {
      console.error('Submission error:', error);
      if (error.response?.data?.error) {
        setError(error.response.data.error);
      } else {
        setError('Error submitting the form. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      
      <div className="container" style={{ marginTop: '76px' }}>
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            {/* Header */}
            <div className="row mb-4">
              <div className="col-12">
                <div className="d-flex align-items-center">
                  <div className="bg-success bg-opacity-10 rounded-circle p-3 me-3">
                    <i className="fas fa-user-plus text-success fs-3"></i>
                  </div>
                  <div>
                    <h2 className="mb-1 fw-bold text-success">Student Admission</h2>
                    <p className="text-muted mb-0">Join our hostel community and start your journey</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-header text-white fw-bold" 
                   style={{
                     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                     padding: '16px 24px',
                     border: 'none'
                   }}>
                <h5 className="mb-0 text-white">
                  <i className="fas fa-edit me-2"></i>
                  Admission Application Form
                </h5>
              </div>
              <div className="card-body p-4">
                {success && (
                  <div className="alert alert-success d-flex align-items-center">
                    <i className="fas fa-check-circle me-2"></i>
                    Admission form submitted successfully! We will review your application and contact you soon.
                  </div>
                )}

                {error && (
                  <div className="alert alert-danger d-flex align-items-center">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} encType="multipart/form-data">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        <i className="fas fa-user me-1"></i>
                        Full Name
                      </label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <i className="fas fa-user"></i>
                        </span>
                        <input 
                          type="text" 
                          name="name" 
                          value={formData.name} 
                          onChange={handleChange} 
                          className="form-control" 
                          placeholder="Enter your full name"
                          required 
                        />
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        <i className="fas fa-envelope me-1"></i>
                        Email Address
                      </label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <i className="fas fa-envelope"></i>
                        </span>
                        <input 
                          type="email" 
                          name="email" 
                          value={formData.email} 
                          onChange={handleChange} 
                          className="form-control" 
                          placeholder="Enter your email"
                          required 
                        />
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        <i className="fas fa-phone me-1"></i>
                        Phone Number
                      </label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <i className="fas fa-phone"></i>
                        </span>
                        <input 
                          type="tel" 
                          name="phone" 
                          value={formData.phone} 
                          onChange={handleChange} 
                          className="form-control" 
                          placeholder="Enter your phone number"
                          required 
                        />
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        <i className="fas fa-percentage me-1"></i>
                        12th Percentage
                      </label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <i className="fas fa-percentage"></i>
                        </span>
                        <input
                          type="number"
                          name="percentage_12th"
                          value={formData.percentage_12th}
                          onChange={handleChange}
                          className="form-control"
                          step="0.01"
                          min="0"
                          max="100"
                          placeholder="Enter your 12th percentage"
                          required
                        />
                        <span className="input-group-text">%</span>
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        <i className="fas fa-file-pdf me-1"></i>
                        12th Result Document
                      </label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <i className="fas fa-file-pdf"></i>
                        </span>
                        <input
                          type="file"
                          name="result_file"
                          className="form-control"
                          accept=".pdf,image/*"
                          required
                          onChange={(e) => setResultFile(e.target.files[0])}
                        />
                      </div>
                      <div className="form-text">
                        <i className="fas fa-info-circle me-1"></i>
                        Upload your 12th result in PDF or image format
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        <i className="fas fa-camera me-1"></i>
                        Student Photo
                      </label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <i className="fas fa-camera"></i>
                        </span>
                        <input
                          type="file"
                          name="student_photo"
                          className="form-control"
                          accept="image/*"
                          required
                          onChange={(e) => setStudentPhoto(e.target.files[0])}
                        />
                      </div>
                      <div className="form-text">
                        <i className="fas fa-info-circle me-1"></i>
                        Upload a recent passport-size photograph
                      </div>
                    </div>
                  </div>

                  <div className="d-grid gap-2 mt-4">
                    <button 
                      type="submit" 
                      className="btn btn-success btn-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Submitting Application...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-paper-plane me-2"></i>
                          Submit Admission Application
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Information Section */}
                <div className="mt-4 p-3 bg-light rounded-3">
                  <h6 className="fw-bold mb-3">
                    <i className="fas fa-info-circle me-2"></i>
                    Important Information
                  </h6>
                  <ul className="list-unstyled text-muted">
                    <li className="mb-2">
                      <i className="fas fa-clock text-warning me-2"></i>
                      Applications are processed within 2-3 business days
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-check text-success me-2"></i>
                      You will receive confirmation via email once processed
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-exclamation text-info me-2"></i>
                      Please ensure all documents are clear and legible
                    </li>
                    <li>
                      <i className="fas fa-phone text-primary me-2"></i>
                      Contact us at +1 (555) 123-4567 for any queries
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="row mt-4">
              <div className="col-12">
                <div className="card border-0 shadow-sm">
                  <div className="card-body text-center">
                    <h6 className="fw-bold mb-3">Need More Information?</h6>
                    <div className="d-flex gap-3 justify-content-center flex-wrap">
                      <Link to="/facilities" className="btn btn-outline-primary btn-sm">
                        <i className="fas fa-star me-1"></i>
                        View Facilities
                      </Link>
                      <Link to="/about" className="btn btn-outline-info btn-sm">
                        <i className="fas fa-info-circle me-1"></i>
                        About Us
                      </Link>
                      <Link to="/login" className="btn btn-outline-success btn-sm">
                        <i className="fas fa-sign-in-alt me-1"></i>
                        Student Login
                      </Link>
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

export default Admission;
