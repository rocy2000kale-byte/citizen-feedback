import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import { FeedbackProvider } from './context/FeedbackContext';
import AppNavbar from './components/Navbar/AppNavbar';
import AppFooter from './components/Footer/AppFooter';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AwarenessPage from './pages/AwarenessPage';
import ImpactPage from './pages/ImpactPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import FeedbackPage from './pages/FeedbackPage';
import CitizenDashboard from './pages/CitizenDashboard';
import SimplePage from './pages/SimplePage';

export default function App() {
  return (
    <AuthProvider>
      <FeedbackProvider>
        <div className="d-flex flex-column min-vh-100">
          <AppNavbar />
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/awareness" element={<AwarenessPage />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<SimplePage title="Privacy Policy" />} />
              <Route path="/terms" element={<SimplePage title="Terms of Service" />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route
                path="/feedback"
                element={
                  <ProtectedRoute>
                    <FeedbackPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <CitizenDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <AppFooter />
        </div>
      </FeedbackProvider>
    </AuthProvider>
  );
}
