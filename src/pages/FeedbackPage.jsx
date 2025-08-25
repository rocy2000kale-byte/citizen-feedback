import React, { useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFeedback } from '../context/FeedbackContext';

function StarRating({ value, onChange }) {
  return (
    <div>
      {[1,2,3,4,5].map((n) => (
        <Button key={n} variant={n <= value ? 'warning' : 'outline-secondary'} className="me-1" onClick={() => onChange(n)} aria-label={`Rate ${n} star`}>
          <i className={n <= value ? 'fas fa-star' : 'far fa-star'} />
        </Button>
      ))}
    </div>
  );
}

export default function FeedbackPage() {
  const { user } = useAuth();
  const { addFeedback } = useFeedback();
  const navigate = useNavigate();

  const [service, setService] = useState('Healthcare');
  const [rating, setRating] = useState(0);
  const [comments, setComments] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (rating === 0 || comments.trim() === '') {
      setError('Please provide a rating and comments.');
      return;
    }
    addFeedback({
      name: user?.name || '',
      email: user?.email || '',
      service,
      rating,
      comments: comments.trim(),
      location: location.trim()
    });
    navigate('/dashboard');
  };

  return (
    <Container className="py-5">
      <h2>Submit Feedback</h2>
      <form className="mt-3" onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input type="text" className="form-control" value={user?.name || ''} readOnly />
        </div>
        <div className="mb-3">
          <label className="form-label">Service Type</label>
          <select className="form-select" value={service} onChange={(e) => setService(e.target.value)}>
            {['Healthcare','Transport','Water','Education','Sanitation','Other'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label me-3">Rating</label>
          <StarRating value={rating} onChange={setRating} />
        </div>
        <div className="mb-3">
          <label className="form-label">Comments</label>
          <textarea className="form-control" rows="4" value={comments} onChange={(e) => setComments(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Location (optional)</label>
          <input className="form-control" value={location} onChange={(e) => setLocation(e.target.value)} />
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <Button type="submit" variant="warning">Submit</Button>
      </form>
    </Container>
  );
}



