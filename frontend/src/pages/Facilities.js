import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Logo from '../components/Logo';

const Facilities = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section position-relative text-white d-flex align-items-center"
               style={{
                 background: 'linear-gradient(rgba(102, 126, 234, 0.8), rgba(118, 75, 162, 0.8)), url("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
                 backgroundSize: 'cover',
                 backgroundPosition: 'center',
                 backgroundAttachment: 'fixed',
                 minHeight: '100vh',
                 marginTop: '0',
                 paddingTop: '76px',
                 paddingBottom: '80px'
               }}>
        {/* Logo Background */}
        <div className="position-absolute top-50 start-50 translate-middle" style={{ zIndex: 1 }}>
          <Logo size="large" showText={false} color="rgba(255, 255, 255, 0.1)" />
        </div>
        
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center">
            <div className="col-lg-8 mx-auto text-center">
              <h1 className="display-3 fw-bold mb-4 text-shadow">
                World-Class Facilities
              </h1>
              <p className="lead mb-5 fs-4 text-shadow" style={{ lineHeight: '1.8' }}>
                Experience modern amenities and comfortable living spaces designed to enhance your academic journey. 
                From high-speed internet to recreational areas, we provide everything you need for a perfect stay.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link to="/admission" className="btn btn-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-user-plus me-2"></i>
                  Apply Now
                </Link>
                <Link to="/about" className="btn btn-outline-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-info-circle me-2"></i>
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="position-absolute bottom-0 start-50 translate-middle-x mb-4" style={{ zIndex: 2 }}>
          <div className="text-center text-white">
            <div className="animate-bounce">
              <i className="fas fa-chevron-down fs-4"></i>
            </div>
            <small className="d-block mt-2">Scroll to explore</small>
          </div>
        </div>
      </section>

      {/* Core Facilities Section */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold text-primary mb-3">Core Facilities</h2>
              <p className="lead text-muted">Essential amenities for comfortable student living</p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-wifi text-primary" style={{ fontSize: '40px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-3">High-Speed WiFi</h5>
                  <p className="text-muted mb-0">
                    Complimentary high-speed internet access throughout the hostel 
                    for seamless online learning and entertainment.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-success bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-utensils text-success" style={{ fontSize: '40px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-3">Mess Facility</h5>
                  <p className="text-muted mb-0">
                    Nutritious and delicious meals served three times daily in our 
                    hygienic mess with varied menu options.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-tshirt text-warning" style={{ fontSize: '40px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-3">Laundry Service</h5>
                  <p className="text-muted mb-0">
                    Modern washing machines and dryers available for students 
                    to maintain clean and fresh clothing.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-info bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-shield-alt text-info" style={{ fontSize: '40px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-3">24/7 Security</h5>
                  <p className="text-muted mb-0">
                    Round-the-clock security personnel and CCTV surveillance 
                    ensuring the safety of all residents.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-danger bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-first-aid text-danger" style={{ fontSize: '40px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-3">Medical Support</h5>
                  <p className="text-muted mb-0">
                    First-aid facilities and medical assistance available 
                    with tie-ups to nearby healthcare providers.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-secondary bg-opacity-10 rounded-circle p-3 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-parking text-secondary" style={{ fontSize: '40px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-3">Parking Space</h5>
                  <p className="text-muted mb-0">
                    Secure parking area for bicycles and two-wheelers 
                    with proper lighting and surveillance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room Types Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold text-primary mb-3">Room Types</h2>
              <p className="lead text-muted">Choose the accommodation that suits your preferences and budget</p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-user text-primary" style={{ fontSize: '48px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-3">Single Room</h5>
                  <p className="text-muted mb-3">
                    Private room with attached bathroom, study table, wardrobe, 
                    and all essential amenities for focused study.
                  </p>
                  <div className="d-flex justify-content-center gap-2 flex-wrap">
                    <span className="badge bg-primary">Private Bathroom</span>
                    <span className="badge bg-success">Study Table</span>
                    <span className="badge bg-info">Wardrobe</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-success bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-users text-success" style={{ fontSize: '48px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-3">Shared Room (2-3 Beds)</h5>
                  <p className="text-muted mb-3">
                    Comfortable shared accommodation with separate study areas, 
                    perfect for building friendships and collaborative learning.
                  </p>
                  <div className="d-flex justify-content-center gap-2 flex-wrap">
                    <span className="badge bg-success">Shared Bathroom</span>
                    <span className="badge bg-warning">Study Areas</span>
                    <span className="badge bg-info">Community Feel</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-home text-warning" style={{ fontSize: '48px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-3">Premium Suite</h5>
                  <p className="text-muted mb-3">
                    Luxury accommodation with premium amenities, larger space, 
                    and exclusive access to premium facilities.
                  </p>
                  <div className="d-flex justify-content-center gap-2 flex-wrap">
                    <span className="badge bg-warning">Premium Amenities</span>
                    <span className="badge bg-danger">Larger Space</span>
                    <span className="badge bg-primary">Exclusive Access</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Amenities Section */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold text-primary mb-3">Additional Amenities</h2>
              <p className="lead text-muted">Extra features that enhance your living experience</p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-start">
                <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-tv text-primary" style={{ fontSize: '24px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Common TV Room</h6>
                  <p className="text-muted small mb-0">Large screen TV for entertainment and sports</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-start">
                <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-book text-success" style={{ fontSize: '24px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Study Room</h6>
                  <p className="text-muted small mb-0">Quiet study spaces with proper lighting</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-start">
                <div className="bg-warning bg-opacity-10 rounded-circle p-2 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-dumbbell text-warning" style={{ fontSize: '24px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Fitness Corner</h6>
                  <p className="text-muted small mb-0">Basic exercise equipment for fitness</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-start">
                <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-leaf text-info" style={{ fontSize: '24px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Garden Area</h6>
                  <p className="text-muted small mb-0">Peaceful outdoor space for relaxation</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-start">
                <div className="bg-danger bg-opacity-10 rounded-circle p-2 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-coffee text-danger" style={{ fontSize: '24px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Coffee Corner</h6>
                  <p className="text-muted small mb-0">Hot beverages and snacks available</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-start">
                <div className="bg-secondary bg-opacity-10 rounded-circle p-2 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-plug text-secondary" style={{ fontSize: '24px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Power Outlets</h6>
                  <p className="text-muted small mb-0">Multiple charging points for electronic devices</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-start">
                <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-snowflake text-primary" style={{ fontSize: '24px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-1">Air Conditioning</h6>
                  <p className="text-muted small mb-0">Climate control for comfortable living</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-start">
                <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-bell text-success" style={{ fontSize: '24px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-1">24/7 Support</h6>
                  <p className="text-muted small mb-0">Round-the-clock assistance available</p>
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
              <h2 className="display-5 fw-bold mb-4">Ready to Experience Our Facilities?</h2>
              <p className="lead mb-4">
                Join CampusHeaven and enjoy comfortable, modern student accommodation 
                with all the amenities you need for academic success.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link to="/admission" className="btn btn-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-user-plus me-2"></i>
                  Apply Now
                </Link>
                <Link to="/about" className="btn btn-outline-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-info-circle me-2"></i>
                  Learn More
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

export default Facilities;
