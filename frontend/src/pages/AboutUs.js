import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Logo from '../components/Logo';

const AboutUs = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section position-relative text-white d-flex align-items-center"
               style={{
                 background: 'linear-gradient(rgba(102, 126, 234, 0.8), rgba(118, 75, 162, 0.8)), url("https://images.unsplash.com/photo-1523050854058-8df90110c9e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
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
                About Our Hostel
              </h1>
              <p className="lead mb-5 fs-4 text-shadow" style={{ lineHeight: '1.8' }}>
                Providing exceptional student accommodation with modern facilities and a supportive community environment. 
                We believe in creating a home away from home where students can thrive academically and personally.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link to="/facilities" className="btn btn-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-star me-2"></i>
                  Explore Facilities
                </Link>
                <Link to="/admission" className="btn btn-outline-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-user-plus me-2"></i>
                  Apply Now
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

      {/* Mission & Vision */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="text-center mb-4">
                    <div className="bg-primary bg-opacity-10 rounded-circle p-4 mx-auto" style={{ width: 'fit-content' }}>
                      <i className="fas fa-bullseye text-primary" style={{ fontSize: '48px' }}></i>
                    </div>
                  </div>
                  <h3 className="fw-bold text-center mb-3">Our Mission</h3>
                  <p className="text-muted text-center">
                    To provide safe, comfortable, and affordable accommodation that fosters academic excellence, 
                    personal growth, and community building among students. We strive to create a home-like 
                    environment where students can focus on their studies while developing lasting friendships.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="text-center mb-4">
                    <div className="bg-success bg-opacity-10 rounded-circle p-4 mx-auto" style={{ width: 'fit-content' }}>
                      <i className="fas fa-eye text-success" style={{ fontSize: '48px' }}></i>
                    </div>
                  </div>
                  <h3 className="fw-bold text-center mb-3">Our Vision</h3>
                  <p className="text-muted text-center">
                    To be the leading student accommodation provider, recognized for excellence in service, 
                    innovation in facilities, and commitment to student success. We envision creating 
                    communities that inspire learning, collaboration, and personal development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="display-5 fw-bold text-primary mb-4">Our Story</h2>
              <p className="lead text-muted mb-4">
                Founded with a vision to transform student living, our hostel has been serving students 
                for over 5 years with dedication and excellence.
              </p>
              <p className="text-muted mb-4">
                What started as a small accommodation facility has grown into a comprehensive student 
                living community. We understand the challenges students face when moving away from home 
                and have designed our services to address every need.
              </p>
              <p className="text-muted mb-4">
                Our journey has been marked by continuous improvement, listening to student feedback, 
                and implementing modern solutions to create the best possible living experience.
              </p>
              <Link to="/facilities" className="btn btn-primary btn-lg">
                <i className="fas fa-star me-2"></i>
                Explore Our Facilities
              </Link>
            </div>
            <div className="col-lg-6 text-center">
              <div className="bg-gradient rounded-3 p-5 text-white">
                <i className="fas fa-history text-white" style={{ fontSize: '128px', opacity: 0.3 }}></i>
                <h4 className="mt-3">5+ Years of Excellence</h4>
                <p className="mb-0">Serving students with dedication and care</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold text-primary mb-3">Our Core Values</h2>
              <p className="lead text-muted">The principles that guide everything we do</p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="text-center">
                <div className="bg-primary bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-heart text-primary" style={{ fontSize: '48px' }}></i>
                </div>
                <h5 className="fw-bold mb-3">Care & Compassion</h5>
                <p className="text-muted">
                  We treat every student like family, providing care and support in their journey.
                </p>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="text-center">
                <div className="bg-success bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-shield-alt text-success" style={{ fontSize: '48px' }}></i>
                </div>
                <h5 className="fw-bold mb-3">Safety First</h5>
                <p className="text-muted">
                  Your safety is our top priority with 24/7 security and modern safety systems.
                </p>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="text-center">
                <div className="bg-warning bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-star text-warning" style={{ fontSize: '48px' }}></i>
                </div>
                <h5 className="fw-bold mb-3">Excellence</h5>
                <p className="text-muted">
                  We strive for excellence in every aspect of our service and facilities.
                </p>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6">
              <div className="text-center">
                <div className="bg-info bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-users text-info" style={{ fontSize: '48px' }}></i>
                </div>
                <h5 className="fw-bold mb-3">Community</h5>
                <p className="text-muted">
                  Building strong communities where students support and learn from each other.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold text-primary mb-3">Our Dedicated Team</h2>
              <p className="lead text-muted">Meet the people who make it all possible</p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 shadow-sm text-center">
                <div className="card-body p-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-user-tie text-primary" style={{ fontSize: '48px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-2">Rajesh Kumar</h5>
                  <p className="text-muted mb-3">Hostel Manager</p>
                  <p className="text-muted small">
                    With 10+ years of experience in student accommodation management, 
                    Rajesh ensures smooth operations and student satisfaction.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 shadow-sm text-center">
                <div className="card-body p-4">
                  <div className="bg-success bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-user-shield text-success" style={{ fontSize: '48px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-2">Priya Sharma</h5>
                  <p className="text-muted mb-3">Security Head</p>
                  <p className="text-muted small">
                    Priya leads our security team, ensuring the safety and well-being 
                    of all residents with round-the-clock monitoring.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <div className="card border-0 shadow-sm text-center">
                <div className="card-body p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle p-4 mx-auto mb-3" style={{ width: 'fit-content' }}>
                    <i className="fas fa-utensils text-warning" style={{ fontSize: '48px' }}></i>
                  </div>
                  <h5 className="fw-bold mb-2">Amit Patel</h5>
                  <p className="text-muted mb-3">Mess Supervisor</p>
                  <p className="text-muted small">
                    Amit oversees our mess operations, ensuring nutritious and delicious 
                    meals that meet the highest hygiene standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold text-primary mb-3">Why Students Choose Us</h2>
              <p className="lead text-muted">Discover what makes us different</p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="d-flex align-items-start">
                <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-trophy text-primary" style={{ fontSize: '32px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold">Proven Track Record</h6>
                  <p className="text-muted small">5+ years of successful operation with thousands of satisfied students</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4">
              <div className="d-flex align-items-start">
                <div className="bg-success bg-opacity-10 rounded-circle p-3 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-star text-success" style={{ fontSize: '32px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold">Modern Facilities</h6>
                  <p className="text-muted small">State-of-the-art amenities and comfortable living spaces</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4">
              <div className="d-flex align-items-start">
                <div className="bg-warning bg-opacity-10 rounded-circle p-3 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-dollar-sign text-warning" style={{ fontSize: '32px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold">Affordable Pricing</h6>
                  <p className="text-muted small">Competitive rates with transparent pricing and no hidden costs</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4">
              <div className="d-flex align-items-start">
                <div className="bg-info bg-opacity-10 rounded-circle p-3 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-clock text-info" style={{ fontSize: '32px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold">24/7 Support</h6>
                  <p className="text-muted small">Round-the-clock assistance and support for all your needs</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4">
              <div className="d-flex align-items-start">
                <div className="bg-danger bg-opacity-10 rounded-circle p-3 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-map-marker-alt text-danger" style={{ fontSize: '32px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold">Prime Location</h6>
                  <p className="text-muted small">Conveniently located near educational institutions and transport</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4">
              <div className="d-flex align-items-start">
                <div className="bg-secondary bg-opacity-10 rounded-circle p-3 me-3" style={{ width: 'fit-content' }}>
                  <i className="fas fa-calendar-alt text-secondary" style={{ fontSize: '32px' }}></i>
                </div>
                <div>
                  <h6 className="fw-bold">Community Events</h6>
                  <p className="text-muted small">Regular events and activities to build friendships and skills</p>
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
                Experience the difference of living in a well-managed, supportive student community.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link to="/admission" className="btn btn-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-user-plus me-2"></i>
                  Apply Now
                </Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg px-4 py-3 fw-bold">
                  <i className="fas fa-phone me-2"></i>
                  Contact Us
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

export default AboutUs;
