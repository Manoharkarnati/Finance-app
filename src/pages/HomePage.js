import React, { useState } from 'react';
import StatusBar from '../components/StatusBar';

const transactions = [
  { id: 1, name: 'To Jin', category: 'Work', date: '12 jun 2022', amount: -59, type: 'outgoing' },
  { id: 2, name: 'From Google', category: 'Salary', date: '10 jun 2022', amount: +859, type: 'incoming' },
  { id: 3, name: 'To David', category: 'Work', date: '7 jun 2022', amount: -479, type: 'outgoing' },
  { id: 4, name: 'From Google', category: 'Bonus', date: '10 jun 2022', amount: +859, type: 'incoming' },
  { id: 5, name: 'To Alice', category: 'Personal', date: '5 jun 2022', amount: -120, type: 'outgoing' },
];

const OutArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M17 7H7M17 7v10"/>
  </svg>
);

const InArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 7L7 17M7 17h10M7 17V7"/>
  </svg>
);

const FundTransferIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="8" width="20" height="12" rx="2"/>
    <path d="M6 8V6a2 2 0 012-2h8a2 2 0 012 2v2"/>
    <path d="M12 4v4"/>
    <circle cx="12" cy="14" r="2"/>
    <path d="M8 18h8"/>
  </svg>
);

const AddMoneyIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 8v8M8 12h8"/>
  </svg>
);

const MoreIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/>
    <rect x="14" y="14" width="7" height="7" rx="1"/>
  </svg>
);

const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 01-3.46 0"/>
  </svg>
);

const periods = ['This Day', 'This Week', 'This Month', '6 Month'];

export default function HomePage() {
  const [activePeriod, setActivePeriod] = useState('This Week');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <StatusBar />
      <div className="home-page">
        {/* Header */}
        <div className="home-header">
          <div className="user-info">
            <img
              className="avatar"
              src="https://th.bing.com/th/id/OIP.w8jECei4zeK6LfTZTH6xQwHaHa?w=180&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
              alt="KARNATI MANOHAR"
            />
            <div>
              <div className="user-name">KARNATI MANOHAR</div>
              <div className="user-greeting">Hello! Welcome to the dashboard</div>
            </div>
          </div>
          <button className="notif-btn" aria-label="Notifications">
            <BellIcon />
          </button>
        </div>

        {/* Balance Card */}
        <div className="balance-card">
          <div className="balance-label">Total balance</div>
          <div className="balance-amount">$42,295.00 USD</div>
          <div className="balance-divider" />
          <div className="quick-actions">
            <div className="quick-action">
              <div className="action-icon-box"><FundTransferIcon /></div>
              <span className="action-label">Fund Transfer</span>
            </div>
            <div className="quick-action">
              <div className="action-icon-box"><AddMoneyIcon /></div>
              <span className="action-label">Add Money</span>
            </div>
            <div className="quick-action">
              <div className="action-icon-box"><MoreIcon /></div>
              <span className="action-label">More</span>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="section-title">Recent activity</div>

          {/* Period Filter */}
          <div className="period-filter">
            {periods.map(p => (
              <button
                key={p}
                className={`period-btn ${activePeriod === p ? 'active' : ''}`}
                onClick={() => setActivePeriod(p)}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Transactions */}
          <div className="transaction-list">
            {transactions.map((tx, i) => (
              <div
                key={tx.id}
                className="transaction-item"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className={`tx-icon ${tx.type}`}>
                  {tx.type === 'outgoing' ? <OutArrowIcon /> : <InArrowIcon />}
                </div>
                <div className="tx-info">
                  <div className="tx-name">
                    {tx.name}
                    <span className="tx-category"> · {tx.category}</span>
                  </div>
                  <div className="tx-date">{tx.date}</div>
                </div>
                <div className={`tx-amount ${tx.amount < 0 ? 'negative' : 'positive'}`}>
                  {tx.amount < 0 ? `-$${Math.abs(tx.amount)}` : `+$${tx.amount}`}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
