import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const PortfolioDoctorPage: React.FC = () => {
  const { isLoggedIn, deductCredits } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('stocks');
  const [diagnosed, setDiagnosed] = useState(false);
  const [creditToast, setCreditToast] = useState<string | null>(null);

  const handleDiagnose = () => {
    if (!isLoggedIn) {
      navigate('/signin');
      return;
    }
    
    if (deductCredits(20)) {
      setCreditToast('-20 Credits Used');
      setTimeout(() => setCreditToast(null), 3000);
      setTimeout(() => {
        setDiagnosed(true);
      }, 1000);
    } else {
      alert("Not enough credits!");
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '140px 20px', background: 'var(--bg-primary)' }}>
      {/* Credit Usage Toast */}
      {creditToast && (
        <div style={{ position: 'fixed', bottom: '100px', left: '50%', transform: 'translateX(-50%)', background: 'var(--bg-card)', border: '1px solid var(--border)', padding: '12px 24px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 100, boxShadow: '0 10px 40px rgba(0,0,0,0.1)', animation: 'floatUp 2.5s ease-out forwards', pointerEvents: 'none' }}>
          <div style={{ width: '16px', height: '16px', background: 'var(--amber)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>
            <span style={{ fontSize: '10px', fontWeight: 'bold' }}>-</span>
          </div>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '14px' }}>{creditToast}</span>
          <style>
            {`
              @keyframes floatUp { 
                0% { opacity: 0; transform: translate(-50%, 20px); } 
                15% { opacity: 1; transform: translate(-50%, 0); }
                80% { opacity: 1; transform: translate(-50%, -20px); }
                100% { opacity: 0; transform: translate(-50%, -40px); } 
              }
            `}
          </style>
        </div>
      )}
      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
        
        <div style={{ position: 'absolute', top: '-100px', left: '-150px', width: '300px', height: '300px', background: 'radial-gradient(circle, var(--teal), transparent 70%)', opacity: 0.05, filter: 'blur(50px)', borderRadius: '50%' }}></div>

        {!diagnosed ? (
          <>
            <h1 style={{ fontSize: '42px', marginBottom: '16px', textAlign: 'center', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>Portfolio Doctor</h1>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '48px', fontSize: '18px' }}>Upload your portfolio to diagnose hidden risks and overexposures.</p>
            
            <div style={{ position: 'relative', background: 'var(--bg-card)', padding: '50px', borderRadius: '24px', border: '1px solid var(--border)', boxShadow: '0 20px 60px rgba(0,0,0,0.06)' }}>
              {!isLoggedIn && (
                <div style={{ position: 'absolute', inset: 0, background: 'var(--card-glass)', backdropFilter: 'blur(8px)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: '24px' }}>
                  <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-bright)', padding: '40px', borderRadius: '20px', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.1)', maxWidth: '360px' }}>
                    <div style={{ background: 'var(--bg-card)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '1px solid var(--border)', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-secondary)' }}><path d="M19 11V9a7 7 0 0 0-14 0v2"></path><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect></svg>
                    </div>
                    <h3 style={{ color: 'var(--text-primary)', marginBottom: '12px', fontSize: '22px' }}>Locked Feature</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '15px' }}>Sign in to diagnose your portfolio.</p>
                    <button onClick={() => navigate('/signin')} className="btn-primary" style={{ padding: '14px 0', width: '100%', justifyContent: 'center', fontSize: '15px' }}>Sign In to Unlock</button>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
                <button 
                  onClick={() => setActiveTab('stocks')}
                  style={{ flex: 1, padding: '18px', borderRadius: '16px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', transition: 'all 0.3s', background: activeTab === 'stocks' ? 'rgba(52, 211, 153, 0.1)' : 'var(--bg-secondary)', color: activeTab === 'stocks' ? 'var(--emerald)' : 'var(--text-secondary)', border: `1px solid ${activeTab === 'stocks' ? 'rgba(52, 211, 153, 0.3)' : 'var(--border)'}`, boxShadow: activeTab === 'stocks' ? '0 4px 20px rgba(52, 211, 153, 0.05)' : 'none' }}
                >
                  Stock Holdings
                </button>
                <button 
                  onClick={() => setActiveTab('mf')}
                  style={{ flex: 1, padding: '18px', borderRadius: '16px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', transition: 'all 0.3s', background: activeTab === 'mf' ? 'rgba(13, 148, 136, 0.1)' : 'var(--bg-secondary)', color: activeTab === 'mf' ? 'var(--teal)' : 'var(--text-secondary)', border: `1px solid ${activeTab === 'mf' ? 'rgba(13, 148, 136, 0.3)' : 'var(--border)'}`, boxShadow: activeTab === 'mf' ? '0 4px 20px rgba(13, 148, 136, 0.05)' : 'none' }}
                >
                  Mutual Fund Holdings
                </button>
              </div>

              <div onClick={handleDiagnose} style={{ background: 'var(--bg-secondary)', border: '2px dashed var(--border-bright)', borderRadius: '20px', padding: '80px 20px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s ease' }} onMouseOver={e => {e.currentTarget.style.borderColor = activeTab === 'stocks' ? 'var(--emerald)' : 'var(--teal)'; e.currentTarget.style.background = activeTab === 'stocks' ? 'rgba(52, 211, 153, 0.02)' : 'rgba(13, 148, 136, 0.02)'}} onMouseOut={e => {e.currentTarget.style.borderColor = 'var(--border-bright)'; e.currentTarget.style.background = 'var(--bg-secondary)'}}>
                <div style={{ background: 'var(--bg-card)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: activeTab === 'stocks' ? 'var(--emerald)' : 'var(--teal)' }}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                </div>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '22px', marginBottom: '12px' }}>Upload your portfolio</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '32px' }}>Drag & drop your CSV or Excel file here to begin diagnostics</p>
                <button className="btn-primary" style={{ padding: '12px 32px', borderRadius: '12px', fontSize: '14px', background: activeTab === 'mf' ? 'var(--teal)' : 'var(--emerald)' }}>Browse Files</button>
              </div>
            </div>
          </>
        ) : (
          <div style={{ animation: 'fadeUp 0.5s ease-out forwards' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <h1 style={{ fontSize: '32px', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", margin: 0 }}>Portfolio Health Report</h1>
              <button onClick={() => setDiagnosed(false)} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', padding: '10px 20px', borderRadius: '8px', color: 'var(--text-primary)', cursor: 'pointer' }}>Upload New</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '24px' }}>
              
              <div style={{ background: 'var(--bg-card)', borderRadius: '20px', padding: '32px', border: '1px solid var(--border)' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                  <div style={{ fontSize: '14px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Overall Health Score</div>
                  <div style={{ position: 'relative', width: '160px', height: '160px', margin: '20px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'radial-gradient(circle, var(--bg-card) 60%, var(--bg-secondary) 100%)', border: '8px solid var(--emerald)' }}>
                    <span style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--emerald)', fontFamily: "'Space Grotesk', sans-serif" }}>74</span>
                    <div style={{ position: 'absolute', bottom: '25px', fontSize: '12px', color: 'var(--text-secondary)' }}>/100</div>
                  </div>
                  <div style={{ color: 'var(--emerald)', fontWeight: 600, fontSize: '18px' }}>Moderately Healthy</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Diversification</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Good (80%)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Risk Exposure</span>
                    <span style={{ color: 'var(--red)', fontWeight: 600 }}>High Risk</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Valuation</span>
                    <span style={{ color: 'var(--amber)', fontWeight: 600 }}>Overvalued</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ background: 'var(--bg-card)', borderRadius: '20px', padding: '32px', border: '1px solid var(--border)' }}>
                  <h3 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ background: 'rgba(248, 113, 113, 0.1)', color: 'var(--red)', padding: '6px', borderRadius: '6px' }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg></span>
                    Critical Issues Detected
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '12px', borderLeft: '4px solid var(--red)' }}>
                      <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Overconcentration in Banking</strong>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>42% of your portfolio is in Financials. Consider redistributing 15% towards Auto or IT to mitigate sector-specific downturns.</span>
                    </div>
                    <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '12px', borderLeft: '4px solid var(--amber)' }}>
                      <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '4px' }}>Underperforming Mutual Funds</strong>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>2 of your actively managed funds are underperforming their benchmark index over a 3-year aggregate horizon.</span>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'var(--bg-card)', borderRadius: '20px', padding: '32px', border: '1px solid var(--border)' }}>
                  <h3 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ background: 'rgba(52, 211, 153, 0.1)', color: 'var(--emerald)', padding: '6px', borderRadius: '6px' }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg></span>
                    AI Rebalancing Plan
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '15px' }}>Executing this rebalance will increase your expected Sharpe ratio from 1.1 to 1.6 while reducing maximum drawdown from -22% to -14%.</p>
                  <button className="btn-primary" style={{ padding: '14px 24px', borderRadius: '12px', fontSize: '15px' }}>View Full Trade Suggestions</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
