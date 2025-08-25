import React from "react";
import { Container } from "react-bootstrap";

export default function AwarenessPage() {
  const schemes = [
    {
      title: "Ayushman Bharat Yojana",
      description:
        "Provides health coverage up to ₹5 lakh per family per year for secondary and tertiary hospitalization.",
      colorClass: "card-health",
    },
    {
      title: "Pradhan Mantri Awas Yojana (PMAY)",
      description:
        "Affordable housing scheme for urban and rural poor with subsidy on home loans.",
      colorClass: "card-housing",
    },
    {
      title: "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
      description:
        "Financial inclusion initiative ensuring access to banking and savings accounts.",
      colorClass: "card-finance",
    },
    {
      title: "Digital India Mission",
      description:
        "Aims to transform India into a digitally empowered society and knowledge economy.",
      colorClass: "card-digital",
    },
    {
      title: "Skill India Mission",
      description:
        "Provides skills training and certification to empower youth for job opportunities.",
      colorClass: "card-skill",
    },
    {
      title: "Swachh Bharat Mission",
      description:
        "Campaign for clean streets, towns, and rural areas promoting sanitation and hygiene.",
      colorClass: "card-clean",
    },
  ];

  return (
    <Container className="py-5">
      <style>
        {`
        .scheme-card {
          transition: all 0.35s ease;
          border-radius: 14px;
          color: #fff;
          padding: 1.2rem;
          box-shadow: 0px 6px 16px rgba(0,0,0,0.15);
        }
        .scheme-card:hover {
          transform: translateY(-10px) scale(1.04);
          box-shadow: 0px 10px 28px rgba(0,0,0,0.3);
          filter: brightness(1.08);
          cursor: pointer;
        }
        .scheme-card .card-title {
          font-weight: 700;
          font-size: 1.2rem;
          margin-bottom: 0.5rem;
        }
        .scheme-card .card-text {
          font-size: 0.92rem;
          line-height: 1.5;
        }

        /* Modern Premium Gradient Palettes */
        .card-health {
          background: linear-gradient(135deg, #43cea2, #185a9d);
        }
        .card-housing {
          background: linear-gradient(135deg, #ff9a8b, #ff6a00);
          color: #222; /* dark text for better contrast */
        }
        .card-finance {
          background: linear-gradient(135deg, #0f9b0f, #38ef7d);
        }
        .card-digital {
          background: linear-gradient(135deg, #7F00FF, #E100FF);
        }
        .card-skill {
          background: linear-gradient(135deg, #fc6076, #ff9a44);
        }
        .card-clean {
          background: linear-gradient(135deg, #56ab2f, #a8e063);
          color: #222;
        }
      `}
      </style>

      <h2 className="mb-3 text-center fw-bold">Awareness</h2>
      <p className="text-center text-muted mb-4">
        Explore articles on government schemes, rights, and civic participation.
      </p>

      <div className="row g-4 mt-1">
        {schemes.map((scheme, index) => (
          <div className="col-md-4" key={index}>
            <div className={`card scheme-card h-100 ${scheme.colorClass}`}>
              <div className="card-body">
                <h5 className="card-title">{scheme.title}</h5>
                <p className="card-text">{scheme.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
