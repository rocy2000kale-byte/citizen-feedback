import React from 'react';
import { Container } from 'react-bootstrap';

export default function SimplePage({ title }) {
  return (
    <Container className="py-5"><h2>{title}</h2><p>Content coming soon.</p></Container>
  );
}


