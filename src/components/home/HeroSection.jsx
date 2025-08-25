import React from 'react';
import { Container, Button, Row, Col, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero-section text-light d-flex align-items-center">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <Container className="hero-content position-relative">
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="hero-text-col">
            <div className="hero-text">
              <Badge bg="warning" className="mb-3 px-3 py-2 fs-6 hero-badge">
                🌟 Making Change Happen
              </Badge>
              <h1 className="display-4 fw-bold text-white mb-4 hero-title">
                Making Citizen Voices 
                <span className="text-warning d-block">Heard & Acted Upon</span>
              </h1>
              <p className="lead text-light mb-4 hero-description">
                Your feedback drives real improvements in public services. 
                Join thousands of citizens making a difference in their communities.
              </p>
              <div className="hero-buttons">
                <Button 
                  as={Link} 
                  to="/feedback" 
                  size="lg" 
                  variant="warning" 
                  className="btn-cta me-3"
                >
                  Give Feedback Now
                </Button>
                <Button 
                  variant="outline-light" 
                  size="lg" 
                  className="btn-outline-custom"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </Col>
          <Col lg={6} className="hero-illustration-col">
            <div className="hero-illustration">
              <div className="floating-card">
                <div className="stats-card">
                  <h4 className="text-primary mb-3">Real-Time Impact</h4>
                  <Row className="g-3">
                    <Col xs={6}>
                      <div className="stat-mini">
                        <h5 className="text-success mb-1">9.2k+</h5>
                        <small className="text-muted">Resolved</small>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div className="stat-mini">
                        <h5 className="text-warning mb-1">24h</h5>
                        <small className="text-muted">Avg Response</small>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
