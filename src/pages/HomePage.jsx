import React from "react";
import { Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  // Categories
  const categories = [
    {
      title: "Healthcare",
      description:
        "Report experiences with clinics, hospitals, and public health services.",
      bgImage:
        "https://images.unsplash.com/photo-1588776814546-ec89bd7f72a7?q=80&w=800&auto=format&fit=crop",
      colorOverlay: "rgba(79,172,254,0.65)",
    },
    {
      title: "Transport",
      description: "Buses, metros, roads—your feedback guides improvements.",
      bgImage:
        "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop",
      colorOverlay: "rgba(255,153,102,0.65)",
    },
    {
      title: "Water & Utilities",
      description:
        "Water, electricity, sanitation—help identify service gaps.",
      bgImage:
        "https://images.unsplash.com/photo-1566843976165-5ecb2cb30c66?q=80&w=800&auto=format&fit=crop",
      colorOverlay: "rgba(17,153,142,0.65)",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        className="hero-section text-light d-flex align-items-center"
        style={{
          
          //  backgroundImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        backgroundImage: `
          linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%),
          url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1950&q=80')
        `,


          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "65vh",
        }}
      >
        <Container className="text-center">
          <h1 className="display-4 fw-bold mb-3">
            Making Citizen Voices Heard
          </h1>
          <p className="lead mb-4">
            Share your experiences to improve public services.
          </p>
          <Button as={Link} to="/feedback" size="lg" variant="warning">
            Give Feedback
          </Button>
        </Container>
      </section>

      {/* Categories Section */}
      <Container className="py-5">
        <h2 className="text-center fw-bold mb-5">Choose a Category</h2>
        <div className="row g-4">
          {categories.map((cat, index) => (
            <div className="col-md-4" key={index}>
              <div
                className="card h-100 text-white shadow-lg border-0"
                style={{
                  cursor: "pointer",
                  borderRadius: "16px",
                  backgroundImage: `url(${cat.bgImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  height: "320px",
                  position: "relative",
                  overflow: "hidden",
                  transition: "transform 0.3s ease",
                }}
                // Navigate to /feedback with category info
                onClick={() =>
                  navigate("/feedback", { state: { category: cat.title } })
                }
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                {/* Overlay */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: cat.colorOverlay,
                    zIndex: 1,
                  }}
                ></div>

                {/* Card Body */}
                <div
                  className="card-body d-flex flex-column justify-content-end"
                  style={{ position: "relative", zIndex: 2 }}
                >
                  <h4 className="fw-bold">{cat.title}</h4>
                  <p>{cat.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
