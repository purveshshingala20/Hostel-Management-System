import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Logo from "../components/Logo";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section position-relative" 
               style={{
                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                 minHeight: '100vh',
                 display: 'flex',
                 alignItems: 'center',
                 marginTop: '0',
                 paddingTop: '76px'
               }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="text-white">
                <div className="d-flex align-items-center mb-4">
                  <Logo size="large" showText={false} />
                  <h1 className="display-4 fw-bold mb-0 ms-3">
                    CampusHeaven
                  </h1>
                </div>
                <h2 className="h3 fw-bold mb-4">
                  Your Home Away From Home
                </h2>
                <p className="lead mb-4">
                  Experience comfortable, safe, and affordable student accommodation with modern facilities, 
                  24/7 security, and a supportive community environment.
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <Link to="/admission" className="btn btn-light btn-lg px-4 py-3 fw-bold">
                    <i className="fas fa-user-plus me-2"></i>
                    Apply Now
                  </Link>
                  <Link to="/facilities" className="btn btn-outline-light btn-lg px-4 py-3 fw-bold">
                    <i className="fas fa-star me-2"></i>
                    View Facilities
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="hero-image">
                <i className="fas fa-home text-white" style={{ fontSize: '240px', opacity: 0.3 }}></i>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="position-absolute bottom-0 start-50 translate-middle-x mb-4">
          <div className="text-white text-center">
            <i className="fas fa-chevron-down fs-4 animate-bounce"></i>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold text-primary mb-3">Why Choose Our Hostel?</h2>
              <p className="lead text-muted">We provide everything you need for a comfortable student life</p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body text-center p-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-shield-alt text-primary fs-1"></i>
                  </div>
                  <h5 className="fw-bold mb-3">24/7 Security</h5>
                  <p className="text-muted">
                    Round-the-clock security personnel and CCTV surveillance ensure your safety at all times.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body text-center p-4">
                  <div className="bg-success bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-wifi text-success fs-1"></i>
                  </div>
                  <h5 className="fw-bold mb-3">High-Speed WiFi</h5>
                  <p className="text-muted">
                    Stay connected with lightning-fast internet access throughout the hostel premises.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-utensils text-warning fs-1"></i>
                  </div>
                  <h5 className="fw-bold mb-3">Quality Mess</h5>
                  <p className="text-muted">
                    Nutritious and delicious meals prepared in hygienic conditions by professional chefs.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body text-center p-4">
                  <div className="bg-info bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-bed text-info fs-1"></i>
                  </div>
                  <h5 className="fw-bold mb-3">Comfortable Rooms</h5>
                  <p className="text-muted">
                    Well-furnished rooms with modern amenities for a comfortable living experience.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body text-center p-4">
                  <div className="bg-danger bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-gamepad text-danger fs-1"></i>
                  </div>
                  <h5 className="fw-bold mb-3">Recreation Area</h5>
                  <p className="text-muted">
                    Dedicated spaces for sports, games, and social activities to unwind and connect.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body text-center p-4">
                  <div className="bg-secondary bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-users text-secondary fs-1"></i>
                  </div>
                  <h5 className="fw-bold mb-3">Community Living</h5>
                  <p className="text-muted">
                    Build lasting friendships and create memories in our supportive community environment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row text-center">
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="d-flex flex-column align-items-center">
                <i className="fas fa-users fs-1 mb-2"></i>
                <h3 className="fw-bold mb-1">500+</h3>
                <p className="mb-0">Happy Students</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="d-flex flex-column align-items-center">
                <i className="fas fa-bed fs-1 mb-2"></i>
                <h3 className="fw-bold mb-1">100+</h3>
                <p className="mb-0">Rooms Available</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="d-flex flex-column align-items-center">
                <i className="fas fa-star fs-1 mb-2"></i>
                <h3 className="fw-bold mb-1">4.8</h3>
                <p className="mb-0">Average Rating</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="d-flex flex-column align-items-center">
                <i className="fas fa-calendar-check fs-1 mb-2"></i>
                <h3 className="fw-bold mb-1">5+</h3>
                <p className="mb-0">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold text-primary mb-3">What Our Students Say</h2>
              <p className="lead text-muted">Hear from our satisfied residents</p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-primary rounded-circle p-2 me-3">
                      <i className="fas fa-user text-white"></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">Rahul Sharma</h6>
                      <small className="text-muted">Computer Science Student</small>
                    </div>
                  </div>
                  <p className="text-muted">
                    "The hostel provides excellent facilities and a great learning environment. 
                    The staff is very helpful and the food is amazing!"
                  </p>
                  <div className="text-warning">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-success rounded-circle p-2 me-3">
                      <i className="fas fa-user text-white"></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">Priya Patel</h6>
                      <small className="text-muted">Engineering Student</small>
                    </div>
                  </div>
                  <p className="text-muted">
                    "I love the community here! The WiFi is super fast and the security makes me feel safe. 
                    Highly recommended for students!"
                  </p>
                  <div className="text-warning">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-warning rounded-circle p-2 me-3">
                      <i className="fas fa-user text-white"></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">Amit Kumar</h6>
                      <small className="text-muted">Medical Student</small>
                    </div>
                  </div>
                  <p className="text-muted">
                    "The rooms are clean and comfortable. The mess food is healthy and tasty. 
                    Perfect place for focused studying!"
                  </p>
                  <div className="text-warning">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-gradient text-white" 
               style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container">
          <div className="row text-center">
            <div className="col-lg-8 mx-auto">
              <h2 className="display-5 fw-bold mb-4">Ready to Join Our Community?</h2>
              <p className="lead mb-4">
                Don't miss out on the best student accommodation experience. Apply now and secure your spot!
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link to="/admission" className="btn btn-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-user-plus me-2"></i>
                  Apply Now
                </Link>
                <Link to="/login" className="btn btn-outline-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-sign-in-alt me-2"></i>
                  Student Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
