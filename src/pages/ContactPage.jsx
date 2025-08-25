import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { EnvelopeFill, TelephoneFill, GeoAltFill } from 'react-bootstrap-icons';

export default function ContactPage() {
  return (
    <Container className="py-5 d-flex justify-content-center">
      <Card className="shadow-lg border-0 p-4" style={{ maxWidth: '500px', borderRadius: '12px' }}>
        <h2 className="text-center mb-4" style={{ fontWeight: '600', color: '#2c3e50' }}>
          Contact Us
        </h2>

        <div className="mb-3 d-flex align-items-center">
          <EnvelopeFill size={20} className="me-3 text-primary" />
          <span>Email: support@citizenfeedback.example</span>
        </div>

        <div className="mb-3 d-flex align-items-center">
          <TelephoneFill size={20} className="me-3 text-success" />
          <span>Phone: +1 (555) 123-4567</span>
        </div>

        <div className="d-flex align-items-center">
          <GeoAltFill size={20} className="me-3 text-danger" />
          <span>Office: 123 Civic Center, Main City</span>
        </div>
      </Card>
    </Container>
  );
}
