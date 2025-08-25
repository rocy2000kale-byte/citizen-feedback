import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function AppFooter() {
  return (
    <footer className="footer mt-auto">
      <Container>
        <Row className="g-4">
          <Col lg={4} md={6}>
            <div className="d-flex align-items-center mb-3">
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=60&auto=format&fit=crop" 
                alt="Government Logo" 
                className="rounded-circle me-3"
                style={{ width: '50px', height: '50px', objectFit: 'cover' }}
              />
              <div>
                <h5 className="mb-0">Citizen Feedback System</h5>
                <small className="text-muted">Empowering Citizens, Improving Services</small>
              </div>
            </div>
            <p className="text-light opacity-75">
              A transparent platform for citizens to voice their concerns and contribute 
              to the betterment of public services in our community.
            </p>
          </Col>
          
          <Col lg={2} md={6}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-decoration-none">
                  <i className="fas fa-home me-2"></i>Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-decoration-none">
                  <i className="fas fa-info-circle me-2"></i>About Us
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/feedback" className="text-decoration-none">
                  <i className="fas fa-comment-dots me-2"></i>Submit Feedback
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-decoration-none">
                  <i className="fas fa-envelope me-2"></i>Contact
                </Link>
              </li>
            </ul>
          </Col>
          
          <Col lg={2} md={6}>
            <h5>Resources</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/awareness" className="text-decoration-none">
                  <i className="fas fa-lightbulb me-2"></i>Awareness
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/impact" className="text-decoration-none">
                  <i className="fas fa-chart-line me-2"></i>Impact Stories
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/privacy" className="text-decoration-none">
                  <i className="fas fa-shield-alt me-2"></i>Privacy Policy
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/terms" className="text-decoration-none">
                  <i className="fas fa-file-contract me-2"></i>Terms of Service
                </Link>
              </li>
            </ul>
          </Col>
          
          <Col lg={4} md={6}>
            <h5>Connect With Us</h5>
            <p className="text-light opacity-75 mb-3">
              Stay updated with the latest news and improvements in public services.
            </p>
            <div className="d-flex gap-3 mb-3">
              <a 
                href="https://twitter.com" 
                className="text-decoration-none p-2 rounded-circle d-inline-flex align-items-center justify-content-center"
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
                  e.target.style.transform = 'translateY(0)';
                }}
                aria-label="Twitter"
              >
                <i className="fab fa-twitter text-light" />
              </a>
              <a 
                href="https://facebook.com" 
                className="text-decoration-none p-2 rounded-circle d-inline-flex align-items-center justify-content-center"
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
                  e.target.style.transform = 'translateY(0)';
                }}
                aria-label="Facebook"
              >
                <i className="fab fa-facebook text-light" />
              </a>
              <a 
                href="https://instagram.com" 
                className="text-decoration-none p-2 rounded-circle d-inline-flex align-items-center justify-content-center"
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
                  e.target.style.transform = 'translateY(0)';
                }}
                aria-label="Instagram"
              >
                <i className="fab fa-instagram text-light" />
              </a>
            </div>
            <div className="text-light opacity-75">
              <small>
                <i className="fas fa-phone me-2"></i>Emergency: 911<br />
                <i className="fas fa-envelope me-2"></i>support@citizenfeedback.gov
              </small>
            </div>
          </Col>
        </Row>
        
        <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
        
        <Row className="align-items-center">
          <Col md={6}>
            <p className="text-light opacity-75 mb-0">
              <small>&copy; 2024 Citizen Feedback System. All rights reserved.</small>
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="text-light opacity-75 mb-0">
              <small>
                <i className="fas fa-heart text-danger me-1"></i>
                Built for the people, by the people
              </small>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}


