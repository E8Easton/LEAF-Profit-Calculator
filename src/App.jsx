import { useState, useMemo } from 'react';
import './App.css';

// Base Models
const STANDARD_MODEL = [
  { id: 'labor', name: 'Labor', percentage: 20, color: '#2DD4BF', desc: 'Hourly pay, payroll taxes, bonuses' },
  { id: 'taxes', name: 'Taxes', percentage: 15, color: '#ef4444', desc: 'Fed, state, self-employment. Set aside weekly!' },
  { id: 'expenses', name: 'Expenses', percentage: 10, color: '#f59e0b', desc: 'Gas, equipment, software, insurance' },
  { id: 'emergency', name: 'Emergency Fund', percentage: 10, color: '#8b5cf6', desc: 'Repairs, slow months. Goal: 3-6 mos' },
  { id: 'profit', name: 'Owner Profit', percentage: 35, color: '#10b981', desc: 'Your money for owning the business' },
  { id: 'growth', name: 'Growth / Debt', percentage: 10, color: '#0ea5e9', desc: 'Payoff equipment, expanding, marketing' },
];

const ADVANCED_MODEL = [
  { id: 'labor', name: 'Labor', percentage: 20, color: '#2DD4BF', desc: 'Hourly pay, payroll taxes, bonuses' },
  { id: 'taxes', name: 'Taxes', percentage: 15, color: '#ef4444', desc: 'Fed, state, self-employment. Set aside weekly!' },
  { id: 'expenses', name: 'Expenses', percentage: 10, color: '#f59e0b', desc: 'Gas, equipment, software, insurance' },
  { id: 'emergency', name: 'Emergency Fund', percentage: 10, color: '#8b5cf6', desc: 'Repairs, slow months. Goal: 3-6 mos' },
  { id: 'profit', name: 'Owner Profit', percentage: 35, color: '#10b981', desc: 'Your money for owning the business' },
  { id: 'growth', name: 'Growth / Debt', percentage: 10, color: '#0ea5e9', desc: 'Payoff equipment, expanding, marketing' },
];

function App() {
  const [revenueInput, setRevenueInput] = useState('10000');
  const [isAdvanced, setIsAdvanced] = useState(false);
  const [calcMode, setCalcMode] = useState('monthly'); // 'monthly' | 'daily' | 'job'

  // Determine current active model
  const activeModel = isAdvanced ? ADVANCED_MODEL : STANDARD_MODEL;
  
  // Calculate revenue value cleanly
  const revenue = parseFloat(revenueInput) || 0;

  // Breakdown calculations
  const breakdown = useMemo(() => {
    return activeModel.map(cat => ({
      ...cat,
      amount: (revenue * (cat.percentage / 100))
    }));
  }, [revenue, activeModel]);

  const formatMoney = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(val);
  };

  const modeLabels = {
    monthly: 'Monthly Revenue',
    daily: 'Daily Revenue',
    job: 'Job Price'
  };

  return (
    <div className="app-container animate-slide-up">
      <header className="header">
        <h1>Profit Breakdown</h1>
        <p>The simple money model for service businesses</p>
      </header>

      <div className="main-content">
        
        {/* Left Side: Inputs */}
        <section className="input-section glass-card">
          <div className="tabs">
            <button 
              className={`tab ${calcMode === 'monthly' ? 'active' : ''}`}
              onClick={() => setCalcMode('monthly')}
            >Monthly</button>
            <button 
              className={`tab ${calcMode === 'daily' ? 'active' : ''}`}
              onClick={() => setCalcMode('daily')}
            >Daily</button>
            <button 
              className={`tab ${calcMode === 'job' ? 'active' : ''}`}
              onClick={() => setCalcMode('job')}
            >Per Job</button>
          </div>

          <div className="input-group">
            <label htmlFor="revenueInput">{modeLabels[calcMode]}</label>
            <div className="input-wrapper">
              <span className="input-prefix">$</span>
              <input 
                type="number" 
                id="revenueInput"
                value={revenueInput}
                onChange={(e) => setRevenueInput(e.target.value)}
                placeholder="Enter amount..."
                min="0"
                step="any"
              />
            </div>
          </div>

          <div className="toggle-wrapper">
            <div className="toggle-label">
              <span>Advanced Mode</span>
              <small>Optimized Targets</small>
            </div>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={isAdvanced}
                onChange={(e) => setIsAdvanced(e.target.checked)}
              />
              <span className="slider round"></span>
            </label>
          </div>

          {calcMode === 'job' && (
            <div style={{ marginTop: '16px', padding: '16px', background: 'rgba(45, 212, 191, 0.1)', borderRadius: '12px', border: '1px solid rgba(45, 212, 191, 0.3)' }}>
              <h4 style={{ color: '#14B8A6', marginBottom: '8px', fontFamily: 'Montserrat, sans-serif' }}>Daily Job Rule</h4>
              <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: '1.5' }}>
                If you charge <strong style={{color: '#1E293B'}}>{formatMoney(revenue)}</strong> for this job, labor should be MAX <strong style={{color: '#1E293B'}}>{formatMoney(revenue * (isAdvanced ? 0.20 : 0.20))}</strong>. 
                Keep the rest to split across everything else.
              </p>
            </div>
          )}
        </section>

        {/* Right Side: Results */}
        <section className="results-section glass-card">
          <div className="results-header">
            <h2>Breakdown</h2>
            <div className="results-total">{formatMoney(revenue)}</div>
          </div>

          <div className="visual-bar-container">
            {breakdown.map(cat => (
              cat.amount > 0 && (
                <div 
                  key={`bar-${cat.id}`}
                  className="visual-segment" 
                  style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                  title={`${cat.name}: ${cat.percentage}%`}
                />
              )
            ))}
          </div>

          <div className="categories-grid">
            {breakdown.map(cat => (
              <div key={cat.id} className="category-card" style={{ '--cat-color': cat.color }}>
                <div className="cat-header">
                  <span className="cat-name">{cat.name}</span>
                  <span className="cat-percent">{cat.percentage}%</span>
                </div>
                <div className="cat-amount">{formatMoney(cat.amount)}</div>
                <div className="cat-desc">{cat.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

    </div>
  );
}

export default App;
