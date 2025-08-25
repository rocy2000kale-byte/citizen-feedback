import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { FaHandsHelping, FaHeartbeat, FaLeaf, FaTools } from 'react-icons/fa';

export default function AboutPage() {
  const schemes = [
    {
      icon: <FaHandsHelping size={40} color="#007bff" />,
      title: 'Pradhan Mantri Jan Dhan Yojana',
      description: 'A financial inclusion program providing banking facilities, credit, insurance, and pension to citizens.',
      bg: 'lightblue',
      badge: 'Financial Inclusion',
    },
    {
      icon: <FaHeartbeat size={40} color="#dc3545" />,
      title: 'Ayushman Bharat Yojana',
      description: 'A health insurance scheme offering free medical treatment for economically weaker sections at empaneled hospitals.',
      bg: 'lightcoral',
      badge: 'Health',
    },
    {
      icon: <FaLeaf size={40} color="#28a745" />,
      title: 'PM Kisan Samman Nidhi',
      description: 'Direct income support to farmers, ensuring financial help for agricultural needs and household expenses.',
      bg: 'lightgreen',
      badge: 'Agriculture',
    },
    {
      icon: <FaTools size={40} color="#fd7e14" />,
      title: 'Skill India Mission',
      description: 'A program focused on skill development and vocational training to enhance employability for the youth.',
      bg: 'lightsalmon',
      badge: 'Skill Development',
    },
  ];

  return (
    <Container className="py-5">
      <h2 className="mb-4 text-primary fw-bold">About Us</h2>
      <p className="lead" style={{ maxWidth: '700px' }}>
        We are a citizen-first platform enabling transparent feedback to improve public services.
        Our goal is to bridge the gap between people and governance through better communication and accessibility.
      </p>

      <h3 className="mt-5 mb-4 text-secondary fw-semibold">Government Schemes</h3>
      <Row className="g-4">
        {schemes.map(({ icon, title, description, bg, badge }, idx) => (
          <Col key={idx} md={6} lg={4}>
            <Card className="h-100 shadow-sm border-0" style={{ borderRadius: '15px', backgroundColor: bg }}>
              <Card.Body className="d-flex flex-column align-items-center text-center p-4">
                <div className="mb-3">{icon}</div>
                <h5 className="fw-bold">{title}</h5>
                <Badge bg="dark" className="mb-3">{badge}</Badge>
                <Card.Text style={{ fontSize: '0.95rem', color: '#333' }}>
                  {description}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
