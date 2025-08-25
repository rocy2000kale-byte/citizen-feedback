import React from 'react';
import { Navbar, Nav, Container, Button, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar expand="lg" sticky="top" className="navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img 
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=50&auto=format&fit=crop" 
            alt="Government Logo" 
            className="rounded-circle me-2"
            style={{ width: '35px', height: '35px', objectFit: 'cover' }}
          />
          <span className="fw-bold">Citizen Feedback System</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="main-navbar" className="border-0" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="fw-semibold">
              <i className="fas fa-home me-1"></i>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/about" className="fw-semibold">
              <i className="fas fa-info-circle me-1"></i>
              About Us
            </Nav.Link>
            <Nav.Link as={Link} to="/feedback" className="fw-semibold">
              <i className="fas fa-comment-dots me-1"></i>
              Feedback
            </Nav.Link>
            <Nav.Link as={Link} to="/awareness" className="fw-semibold">
              <i className="fas fa-lightbulb me-1"></i>
              Awareness
            </Nav.Link>
            <Nav.Link as={Link} to="/impact" className="fw-semibold">
              <i className="fas fa-chart-line me-1"></i>
              Impact Stories
            </Nav.Link>
            <Nav.Link as={Link} to="/contact" className="fw-semibold">
              <i className="fas fa-envelope me-1"></i>
              Contact
            </Nav.Link>
          </Nav>
          
          <Nav className="ms-auto">
            {user ? (
              <>
                <NavDropdown 
                  title={
                    <span className="text-white">
                      <i className="fas fa-user-circle me-2"></i>
                      {user.name}
                    </span>
                  } 
                  id="user-dropdown"
                  className="me-3"
                >
                  <NavDropdown.Item as={Link} to="/dashboard">
                    <i className="fas fa-tachometer-alt me-2"></i>
                    Dashboard
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/profile">
                    <i className="fas fa-user-edit me-2"></i>
                    Profile
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt me-2"></i>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" className="me-2 btn-secondary">
                  <i className="fas fa-sign-in-alt me-2"></i>
                  Login
                </Button>
                <Button as={Link} to="/signup" className="btn-primary">
                  <i className="fas fa-user-plus me-2"></i>
                  Sign Up
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}



