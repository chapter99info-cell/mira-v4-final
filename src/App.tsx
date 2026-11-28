import React from 'react';
import { LandingPage } from './components/LandingPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { brandConfig } from './brandConfig';

function AppContent() {
  const handleBook = () => {
    window.location.href = `tel:${brandConfig.phone}`;
  };

  return <LandingPage onBookNow={handleBook} />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}