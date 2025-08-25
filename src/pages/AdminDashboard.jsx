import React, { useState } from 'react';
import { Container, Button, Form } from 'react-bootstrap';

export default function AuthenticatedDashboard() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  // Mock feedback data, replace with your useFeedback context or props
  const items = [
    {
      id: 1,
      date: '2025-08-21T10:00:00Z',
      name: 'Alice',
      service: 'Healthcare',
      rating: 4,
      status: 'Resolved',
      comments: 'Good service',
    },
    {
      id: 2,
      date: '2025-08-20T12:30:00Z',
      name: 'Bob',
      service: 'Transport',
      rating: 3,
      status: 'Pending',
      comments: 'Delayed response',
    },
  ];

  const [service, setService] = useState('All');
  const [minRating, setMinRating] = useState(1);

  // Mock login function - replace with real API
  const handleLogin = (e) => {
    e.preventDefault();
    setError(null);
    if (!username.trim() || !password.trim()) {
      setError('Please enter username and password');
      return;
    }
    // Example: username: admin, password: admin123
    if (username === 'admin' && password === 'admin123') {
      setUser({ name: username });
    } else {
      setError('Invalid username or password');
    }
  };

  const filtered = items.filter(
    (f) => (service === 'All' || f.service === service) && f.rating >= minRating
  );

  if (!user) {
    return (
      <Container className="py-5" style={{ maxWidth: '400px' }}>
        <h2 className="mb-4 text-center">User Login</h2>
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3" controlId="formUsername">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>

          {error && <div className="text-danger mb-3">{error}</div>}

          <Button variant="primary" type="submit" className="w-100">
            Login
          </Button>
        </Form>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="mb-4">Welcome, {user.name}</h2>
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
        <div className="mb-2">
          <label className="form-label me-2">Service Filter:</label>
          <select
            className="form-select d-inline-block w-auto"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            {['All', 'Healthcare', 'Transport', 'Water', 'Education', 'Sanitation', 'Other'].map(
              (s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              )
            )}
          </select>
        </div>
        <div className="mb-2">
          <label className="form-label me-2">Minimum Rating:</label>
          <input
            type="number"
            className="form-control d-inline-block"
            style={{ width: '80px' }}
            min="1"
            max="5"
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
          />
        </div>
        <Button variant="secondary" onClick={() => setUser(null)}>
          Logout
        </Button>
      </div>

      <div className="table-responsive shadow-sm rounded">
        <table className="table table-hover table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Service</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Comments</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  No matching feedback.
                </td>
              </tr>
            ) : (
              filtered.map((f) => (
                <tr key={f.id}>
                  <td>{new Date(f.date).toLocaleString()}</td>
                  <td>{f.name}</td>
                  <td>{f.service}</td>
                  <td>{f.rating}</td>
                  <td>{f.status}</td>
                  <td>{f.comments}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Container>
  );
}
