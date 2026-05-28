import React, { useState } from 'react';
import StatusBar from '../components/StatusBar';

const months = [
  { label: 'Jan', value: 55, amount: 5800 },
  { label: 'Feb', value: 38, amount: 4200 },
  { label: 'Mar', value: 82, amount: 8295 },
  { label: 'Apr', value: 48, amount: 5100 },
  { label: 'May', value: 65, amount: 7000 },
  { label: 'Jun', value: 30, amount: 3200 },
];

const allTransactions = [
  { id: 1, name: 'To Jin', category: 'Work', date: '12 jun 2022', amount: -59, type: 'outgoing' },
  { id: 2, name: 'From Google', category: 'Salary', date: '10 jun 2022', amount: +859, type: 'incoming' },
  { id: 3, name: 'To David', category: 'Work', date: '7 jun 2022', amount: -479, type: 'outgoing' },
  { id: 4, name: 'From Google', category: 'Bonus', date: '10 jun 2022', amount: +859, type: 'incoming' },
  { id: 5, name: 'To Alice', category: 'Personal', date: '5 jun 2022', amount: -120, type: 'outgoing' },
  { id: 6, name: 'Netflix', category: 'Subscription', date: '4 jun 2022', amount: -18, type: 'outgoing' },
];

const periods = ['This Day', 'This Week', 'This Month', '6 Month'];

const OutArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M17 7H7M17 7v10"/>
  </svg>
);
const InArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 7L7 17M7 17h10M7 17V7"/>
  </svg>
);
const TrendDownIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
    <polyline points="17 18 23 18 23 12"/>
  </svg>
);
const TrendUpIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

export default function TransactionPage() {
  const [activeMonth, setActiveMonth] = useState(2); // March
  const [activePeriod, setActivePeriod] = useState('This Week');

  const selected = months[activeMonth];

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div className="transaction-page">

        {/* Chart Card */}
        <div className="chart-card">
          <div className="chart-period">{selected.label === 'Mar' ? 'March' : selected.label} 2022</div>
          <div className="chart-amount">${selected.amount.toLocaleString()}.00 USD</div>

          {/* Bar Chart */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 130, marginBottom: 8 }}>
            {months.map((m, i) => (
              <div
                key={m.label}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                  height: '100%',
                  justifyContent: 'flex-end',
                  cursor: 'pointer',
                }}
                onClick={() => setActiveMonth(i)}
              >
                <div
                  style={{
                    width: '100%',
                    maxWidth: 38,
                    height: `${m.value}%`,
                    borderRadius: '10px 10px 6px 6px',
                    background: i === activeMonth ? 'var(--primary)' : '#e5e5ef',
                    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transform: i === activeMonth ? 'scaleY(1.03)' : 'scaleY(1)',
                    transformOrigin: 'bottom',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Month Labels */}
          <div style={{ display: 'flex', gap: 10 }}>
            {months.map((m, i) => (
              <div
                key={m.label}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  fontSize: 11,
                  color: i === activeMonth ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: i === activeMonth ? 700 : 500,
                  cursor: 'pointer',
                }}
                onClick={() => setActiveMonth(i)}
              >
                {m.label}
              </div>
            ))}
          </div>

          {/* Stats Row */}
          <div className="chart-stats">
            <div className="chart-stat">
              <div className="stat-icon">
                <TrendDownIcon />
              </div>
              <div>
                <div className="stat-label">Income</div>
                <div className="stat-value">$453.00</div>
              </div>
            </div>
            <div style={{ width: 1, background: 'var(--border)', margin: '0 4px' }} />
            <div className="chart-stat">
              <div className="stat-icon">
                <TrendUpIcon />
              </div>
              <div>
                <div className="stat-label">Spend</div>
                <div className="stat-value">$453.00</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{ paddingBottom: 16 }}>
          <div className="section-title">Recent activity</div>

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

          <div className="transaction-list">
            {allTransactions.map((tx, i) => (
              <div
                key={tx.id}
                className="transaction-item"
                style={{ animationDelay: `${i * 0.05}s` }}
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
