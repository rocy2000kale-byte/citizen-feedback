import React from 'react';
import { Container } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useFeedback } from '../context/FeedbackContext';

export default function CitizenDashboard() {
  const { user } = useAuth();
  const { items } = useFeedback();
  const mine = items.filter((f) => f.email === user?.email);
  return (
    <Container className="py-5">
      <h2>Your Feedback</h2>
      <div className="table-responsive mt-3">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Date</th><th>Service</th><th>Rating</th><th>Status</th><th>Comments</th>
            </tr>
          </thead>
          <tbody>
            {mine.map((f) => (
              <tr key={f.id}>
                <td>{new Date(f.date).toLocaleString()}</td>
                <td>{f.service}</td>
                <td>{f.rating}</td>
                <td>{f.status}</td>
                <td>{f.comments}</td>
              </tr>
            ))}
            {mine.length === 0 && (
              <tr><td colSpan="5" className="text-center">No feedback yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </Container>
  );
}


