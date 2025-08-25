

// import React from 'react';
// import { Container, Row, Col, Card } from 'react-bootstrap';

// export default function ImpactPage() {
//   const benefits = [
//     {
//       title: 'Improved Public Services',
//       description:
//         'Citizen feedback helps identify gaps and improve the quality and efficiency of public services, making them more responsive to community needs.',
//     },
//     {
//       title: 'Enhanced Transparency',
//       description:
//         'Communities gain insight into government actions and decisions, fostering trust and accountability.',
//     },
//     {
//       title: 'Empowered Citizens',
//       description:
//         'Individuals feel valued and heard when their input leads to real change, encouraging greater civic engagement.',
//     },
//     {
//       title: 'Better Resource Allocation',
//       description:
//         'Feedback helps optimize the use of public resources by focusing efforts where they matter most.',
//     },
//   ];

//   const governmentSchemes = [
//     {
//       name: 'Digital India',
//       details:
//         'A campaign to ensure government services are made available to citizens electronically, improving accessibility and transparency.',
//     },
//     {
//       name: 'Swachh Bharat Abhiyan',
//       details:
//         'A nationwide cleanliness campaign aimed at improving sanitation and public health through citizen participation.',
//     },
//     {
//       name: 'Jan Dhan Yojana',
//       details:
//         'A financial inclusion program that provides bank accounts to millions of unbanked citizens to empower them economically.',
//     },
//     {
//       name: 'Smart Cities Mission',
//       details:
//         'An initiative to promote sustainable and inclusive development in urban areas through smart infrastructure and citizen feedback.',
//     },
//   ];

//   return (
//     <Container className="py-5">
//       <h2 className="mb-4">Impact Stories</h2>
//       <p className="mb-5">
//         Read how citizen feedback led to tangible improvements in services and
//         discover the benefits communities experience.
//       </p>

//       <Row className="g-4 mb-5">
//         {benefits.map((benefit, idx) => (
//           <Col key={idx} md={6} lg={4}>
//             <Card className="h-100 shadow-sm">
//               <Card.Body>
//                 <Card.Title>{benefit.title}</Card.Title>
//                 <Card.Text>{benefit.description}</Card.Text>
//               </Card.Body>
//             </Card>
//           </Col>
//         ))}
//       </Row>

//       <h3 className="mb-4">Relevant Government Schemes</h3>
//       <Row className="g-4">
//         {governmentSchemes.map((scheme, idx) => (
//           <Col key={idx} md={6} lg={4}>
//             <Card className="h-100 border-primary shadow-sm">
//               <Card.Body>
//                 <Card.Title>{scheme.name}</Card.Title>
//                 <Card.Text>{scheme.details}</Card.Text>
//               </Card.Body>
//             </Card>
//           </Col>
//         ))}
//       </Row>
//     </Container>
//   );
// }


import React, { useEffect } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';

export default function ImpactPage() {
  const benefits = [
    {
      title: 'Improved Public Services',
      description:
        'Citizen feedback helps identify gaps and improve the quality and efficiency of public services, making them more responsive to community needs.',
      icon: '🏛️',
      color: 'primary'
    },
    {
      title: 'Enhanced Transparency',
      description:
        'Communities gain insight into government actions and decisions, fostering trust and accountability.',
      icon: '🔍',
      color: 'info'
    },
    {
      title: 'Empowered Citizens',
      description:
        'Individuals feel valued and heard when their input leads to real change, encouraging greater civic engagement.',
      icon: '💪',
      color: 'success'
    },
    {
      title: 'Better Resource Allocation',
      description:
        'Feedback helps optimize the use of public resources by focusing efforts where they matter most.',
      icon: '📊',
      color: 'warning'
    },
  ];

  const governmentSchemes = [
    {
      name: 'Digital India',
      details:
        'A campaign to ensure government services are made available to citizens electronically, improving accessibility and transparency.',
      status: 'Active',
      year: '2015'
    },
    {
      name: 'Swachh Bharat Abhiyan',
      details:
        'A nationwide cleanliness campaign aimed at improving sanitation and public health through citizen participation.',
      status: 'Ongoing',
      year: '2014'
    },
    {
      name: 'Jan Dhan Yojana',
      details:
        'A financial inclusion program that provides bank accounts to millions of unbanked citizens to empower them economically.',
      status: 'Active',
      year: '2014'
    },
    {
      name: 'Smart Cities Mission',
      details:
        'An initiative to promote sustainable and inclusive development in urban areas through smart infrastructure and citizen feedback.',
      status: 'Ongoing',
      year: '2015'
    },
  ];

  // Add interactive effects
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      /* Benefit Cards Animation */
      .benefit-card {
        position: relative;
        transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
        cursor: pointer;
        overflow: hidden;
        background: linear-gradient(145deg, #ffffff, #f8f9fa);
        border: none !important;
      }

      .benefit-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
        transition: left 0.5s;
        z-index: 1;
      }

      .benefit-card:hover::before {
        left: 100%;
      }

      .benefit-card:hover {
        transform: translateY(-12px) scale(1.02);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
        border: none !important;
      }

      .benefit-icon {
        transition: transform 0.3s ease;
        position: relative;
        z-index: 2;
      }

      .benefit-card:hover .benefit-icon {
        transform: scale(1.2) rotate(5deg);
      }

      .card-overlay {
        position: absolute;
        bottom: -50px;
        left: 50%;
        transform: translateX(-50%);
        transition: all 0.3s ease;
        opacity: 0;
        z-index: 3;
      }

      .benefit-card:hover .card-overlay {
        bottom: 15px;
        opacity: 1;
      }

      .benefit-card .card-body {
        position: relative;
        z-index: 2;
      }

      /* Scheme Cards Animation */
      .scheme-card {
        position: relative;
        transition: all 0.3s ease;
        cursor: pointer;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        overflow: hidden;
        border: none !important;
      }

      .scheme-card::after {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
        transition: left 0.6s;
        z-index: 1;
      }

      .scheme-card:hover::after {
        left: 100%;
      }

      .scheme-card:hover {
        transform: translateY(-8px) rotateY(5deg);
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2) !important;
      }

      .scheme-card .card-title {
        color: white !important;
        transition: transform 0.3s ease;
        position: relative;
        z-index: 2;
      }

      .scheme-card:hover .card-title {
        transform: translateX(10px);
      }

      .scheme-card .card-text {
        color: rgba(255, 255, 255, 0.9) !important;
        position: relative;
        z-index: 2;
      }

      .scheme-hover-content {
        position: absolute;
        bottom: -40px;
        right: 20px;
        transition: all 0.3s ease;
        opacity: 0;
        z-index: 3;
      }

      .scheme-card:hover .scheme-hover-content {
        bottom: 20px;
        opacity: 1;
      }

      .scheme-hover-btn {
        background: rgba(255, 255, 255, 0.2) !important;
        border-color: rgba(255, 255, 255, 0.3) !important;
        color: white !important;
        backdrop-filter: blur(10px);
        transition: all 0.2s ease;
      }

      .scheme-hover-btn:hover {
        background: rgba(255, 255, 255, 0.3) !important;
        transform: scale(1.05);
        color: white !important;
      }

      /* Section Styling */
      .schemes-section {
        padding: 40px 20px;
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        border-radius: 20px;
        margin-top: 40px;
      }

      /* Badge Styles */
      .scheme-badge {
        position: relative;
        z-index: 2;
      }

      /* Responsive Animations */
      @media (max-width: 768px) {
        .benefit-card:hover,
        .scheme-card:hover {
          transform: translateY(-5px) scale(1.01);
        }
        
        .scheme-card:hover {
          transform: translateY(-5px);
        }
      }

      /* Loading Animation */
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .benefit-card,
      .scheme-card {
        animation: fadeInUp 0.6s ease forwards;
      }

      .benefit-card:nth-child(2) { animation-delay: 0.1s; }
      .benefit-card:nth-child(3) { animation-delay: 0.2s; }
      .benefit-card:nth-child(4) { animation-delay: 0.3s; }

      .scheme-card:nth-child(2) { animation-delay: 0.1s; }
      .scheme-card:nth-child(3) { animation-delay: 0.2s; }
      .scheme-card:nth-child(4) { animation-delay: 0.3s; }

      /* Additional Enhancements */
      .impact-title {
        background: linear-gradient(45deg, #667eea, #764ba2);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .schemes-title {
        color: #2c3e50;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
      }
    `;
    document.head.appendChild(style);

    // Interactive JavaScript effects
    const addCardEffects = () => {
      // 3D tilt effect for scheme cards
      const schemeCards = document.querySelectorAll('.scheme-card');
      
      const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
      };

      const handleMouseLeave = (e) => {
        e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
      };

      schemeCards.forEach((card) => {
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Add effects after a small delay to ensure DOM is ready
    setTimeout(addCardEffects, 100);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h2 className="display-4 fw-bold impact-title mb-3">Impact Stories</h2>
        <p className="lead text-muted">
          Read how citizen feedback led to tangible improvements in services and
          discover the benefits communities experience.
        </p>
      </div>

      {/* Benefits Section */}
      <Row className="g-4 mb-5">
        {benefits.map((benefit, idx) => (
          <Col key={idx} md={6} lg={3}>
            <Card className="benefit-card h-100 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="benefit-icon mb-3">
                  <span className="display-4">{benefit.icon}</span>
                </div>
                <Card.Title className="h5 mb-3">{benefit.title}</Card.Title>
                <Card.Text className="text-muted small">
                  {benefit.description}
                </Card.Text>
                <div className="card-overlay">
                  <Badge bg={benefit.color} className="px-3 py-2">
                    Learn More
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Government Schemes Section */}
      <div className="schemes-section">
        <h3 className="display-6 fw-bold text-center mb-4 schemes-title">
          Relevant Government Schemes
        </h3>
        <Row className="g-4">
          {governmentSchemes.map((scheme, idx) => (
            <Col key={idx} md={6} lg={3}>
              <Card className="scheme-card h-100 shadow">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <Badge 
                      bg="light" 
                      text="dark" 
                      className="px-2 py-1 scheme-badge"
                    >
                      {scheme.year}
                    </Badge>
                    <Badge 
                      bg={scheme.status === 'Active' ? 'success' : 'info'} 
                      className="px-2 py-1 scheme-badge"
                    >
                      {scheme.status}
                    </Badge>
                  </div>
                  <Card.Title className="h5 mb-3">
                    {scheme.name}
                  </Card.Title>
                  <Card.Text className="small">
                    {scheme.details}
                  </Card.Text>
                  <div className="scheme-hover-content">
                    <button className="btn btn-outline-light btn-sm scheme-hover-btn">
                      View Details
                    </button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
}
