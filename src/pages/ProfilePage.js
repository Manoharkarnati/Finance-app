import React from 'react';
import StatusBar from '../components/StatusBar';

const ProfileIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const SettingsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/>
  </svg>
);

const SupportIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18v-6a9 9 0 0118 0v6"/>
    <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/>
  </svg>
);

const SignOutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
    <polyline points="16 17 21 12 16 7"/>
    <line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const menuItems = [
  { label: 'Profile setting', icon: <ProfileIcon />, hasArrow: true },
  { label: 'Setting', icon: <SettingsIcon />, hasArrow: true },
  { label: 'Support', icon: <SupportIcon />, hasArrow: true },
  { label: 'Sign out', icon: <SignOutIcon />, hasArrow: false },
];

export default function ProfilePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div className="profile-page">

        {/* Profile Card */}
        <div className="profile-card">
          <img
            className="profile-avatar"
            src="https://th.bing.com/th/id/OIP.w8jECei4zeK6LfTZTH6xQwHaHa?w=180&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            alt="Toni Kross"
          />
          <div className="profile-name">KARNATI MANOHAR</div>
          <div className="profile-email">manunethakarnarti@gmai.com</div>
        </div>

        {/* Menu */}
        <div className="menu-list">
          {menuItems.map((item, i) => (
            <div
              key={i}
              className="menu-item"
              style={{
                animationDelay: `${i * 0.07}s`,
                animation: 'fadeInUp 0.35s ease both',
              }}
            >
              <div className="menu-icon-wrap">
                {item.icon}
              </div>
              <span className="menu-label">{item.label}</span>
              {item.hasArrow && (
                <span className="menu-arrow">
                  <ChevronRight />
                </span>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
