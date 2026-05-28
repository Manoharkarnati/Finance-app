import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import TransactionPage from './pages/TransactionPage';
import ProfilePage from './pages/ProfilePage';
import BottomNav from './components/BottomNav';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="app-shell">
      {/* Phone mockup wrapper */}
      <div className="phone-frame">
        <div className="phone-screen">
          <div className="screen-content">
            {activeTab === 'home' && <HomePage />}
            {activeTab === 'transaction' && <TransactionPage />}
            {activeTab === 'profile' && <ProfilePage />}
            {activeTab === 'card' && <CardPage />}
          </div>
          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>
    </div>
  );
}

function CardPage() {
  return (
    <div style={{ padding: '32px 20px', flex: 1 }}>
      <h2 style={{ fontFamily: 'DM Sans', fontSize: 22, fontWeight: 700, color: '#1a1a2e' }}>My Cards</h2>
      <div style={{
        marginTop: 20, background: 'linear-gradient(135deg, #1a1a6e 0%, #3d3d9e 100%)',
        borderRadius: 20, padding: '28px 24px', color: '#fff'
      }}>
        <div style={{ fontSize: 13, opacity: 0.7, marginBottom: 24 }}>Total Balance</div>
        <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 32 }}>$42,295.00</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 4 }}>Card Holder</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Toni Kross</div>
          </div>
          <div>
            <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 4 }}>Expires</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>09/26</div>
          </div>
        </div>
        <div style={{ marginTop: 16, fontSize: 16, letterSpacing: 3, opacity: 0.8 }}>
          •••• •••• •••• 4291
        </div>
      </div>
    </div>
  );
}
