import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-color)', color: 'var(--text-main)' }}>
      <Loader2 size={48} className="spin-animate" style={{ color: 'var(--primary)', marginBottom: '20px' }} />
      <h2>Connecting to Server...</h2>
      <p style={{ color: 'var(--text-muted)' }}>Fetching your financial data</p>
    </div>
  );
};

export default LoadingScreen;