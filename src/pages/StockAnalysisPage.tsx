import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface AnalyzedStock {
  id: string;
  name: string;
  timestamp: number;
  eli15Unlocked: boolean;
}

const generateMockStockData = (name: string) => {
  const upper = name.toUpperCase();
  if (upper.includes('TCS') || upper.includes('HDFC') || upper.includes('ZOMATO')) {
    return {
      sector: upper.includes('TCS') ? 'IT Services' : upper.includes('HDFC') ? 'Banking' : 'Food Delivery',
      cmp: upper.includes('TCS') ? '₹3,942.50' : upper.includes('HDFC') ? '₹1,532.10' : '₹184.20',
      high52: upper.includes('TCS') ? '₹4,254.00' : upper.includes('HDFC') ? '₹1,757.00' : '₹188.00',
      low52: upper.includes('TCS') ? '₹3,116.00' : upper.includes('HDFC') ? '₹1,363.00' : '₹49.00',
      verdict: upper.includes('ZOMATO') ? 'HOLD' : 'BUY',
      verdictColor: upper.includes('ZOMATO') ? 'var(--amber)' : '#34d399',
      verdictBg: upper.includes('ZOMATO') ? 'rgba(217, 119, 6, 0.1)' : 'rgba(52, 211, 153, 0.1)',
      verdictMeter: upper.includes('ZOMATO') ? 50 : 92,
      revYoY: upper.includes('TCS') ? '₹2.3L Cr' : upper.includes('HDFC') ? '₹1.8L Cr' : '₹12K Cr',
      revGrowth: '+16.5%',
      patYoY: upper.includes('TCS') ? '₹42K Cr' : upper.includes('HDFC') ? '₹38K Cr' : '₹350 Cr',
      patGrowth: '+12.4%',
      ebitda: upper.includes('TCS') ? '24.5%' : upper.includes('HDFC') ? '-' : '4.2%',
      ebitdaGrowth: '+200 bps',
      debt: '0.1x',
      debtText: 'Strong balance sheet',
      points: [
        `Consistent revenue growth over last 5 quarters.`,
        `Institutional buying detected via block deals in recent sessions.`,
        `RSI and MACD indicate steady bullish momentum.`
      ],
      chartPath: "M0,100 Q20,90 40,80 T80,60 T120,40 T160,50 T200,30 T240,10 T280,0 T300,20",
      chartColor: '#34d399'
    };
  }

  // Default Bad/Avoid case (like Rajesh Exports)
  return {
    sector: 'Jewellery',
    cmp: '₹112.95',
    high52: '₹239.00',
    low52: '₹112.95',
    verdict: 'AVOID',
    verdictColor: '#F87171',
    verdictBg: '#2B1515',
    verdictMeter: 87,
    revYoY: '₹4.2L Cr',
    revGrowth: '+50.7%',
    patYoY: '₹94.9 Cr',
    patGrowth: '-71.8%',
    ebitda: '0.11%',
    ebitdaGrowth: '-110 bps',
    debt: '1.95x',
    debtText: 'High leverage',
    points: [
      `Revenue up 50% but profit crashed 72% — growth creating no value.`,
      `Claimed "debt-free" but balance sheet shows ₹921 Cr borrowings.`,
      `RSI at 27.73 · below all EMAs · trading at 52-week low.`
    ],
    chartPath: "M0,0 Q20,10 40,30 T80,40 T120,80 T160,70 T200,100 T240,110 T280,130 T300,150",
    chartColor: '#F87171'
  };
};

export const StockAnalysisPage: React.FC = () => {
  const { isLoggedIn, deductCredits } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialEli15 = searchParams.get('eli15') === 'true';

  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<AnalyzedStock[]>(() => {
    const saved = localStorage.getItem('stock_history');
    return saved ? JSON.parse(saved) : [];
  });
  
  useEffect(() => {
    localStorage.setItem('stock_history', JSON.stringify(history));
  }, [history]);

  const [activeStockId, setActiveStockId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'decision' | 'report' | 'eli15'>('decision');
  
  const [userToggledSidebar, setUserToggledSidebar] = useState(() => localStorage.getItem('stock_sidebar_pref') !== null);
  const [showSidebar, setShowSidebar] = useState(() => {
    const pref = localStorage.getItem('stock_sidebar_pref');
    if (pref !== null) return pref === 'true';
    const initHistoryResp = localStorage.getItem('stock_history');
    const initHistory = initHistoryResp ? JSON.parse(initHistoryResp) : [];
    return initHistory.length > 0;
  });

  useEffect(() => {
    if (!userToggledSidebar && history.length > 0) {
      setShowSidebar(true);
    }
  }, [history.length, userToggledSidebar]);

  const handleToggleSidebar = () => {
    setShowSidebar(prev => {
      const next = !prev;
      localStorage.setItem('stock_sidebar_pref', String(next));
      setUserToggledSidebar(true);
      return next;
    });
  };
  
  const [creditToast, setCreditToast] = useState<string | null>(null);

  const showToast = (cost: number) => {
    setCreditToast(`-${cost} Credits Used`);
    setTimeout(() => setCreditToast(null), 3000);
  }

  const handleAnalyze = () => {
    if (!isLoggedIn) {
      navigate('/signin');
      return;
    }
    if (!query.trim()) return;
    
    // Initial analysis cost
    const cost = 10; 
    
    if (deductCredits(cost, `Stock Analysis: ${query}`)) {
      showToast(cost);

      const newId = Math.random().toString(36).substr(2, 9);
      const newStock = { id: newId, name: query, timestamp: Date.now(), eli15Unlocked: false };
      
      setHistory(prev => [newStock, ...prev]);
      setActiveStockId(newId);
      setQuery('');
      setActiveTab('decision');
      
      // If user came via ELI15 link, immediately prompt unlock
      if (initialEli15) {
        setTimeout(() => handleUnlockEli15(newId), 500);
      }
    } else {
      alert(`Not enough credits! (Needed: ${cost})`);
    }
  };

  const handleUnlockEli15 = (stockId: string) => {
    const cost = 5;
    const stockName = history.find(s => s.id === stockId)?.name || 'Stock';
    if (window.confirm(`Unlock Explain Like I'm 15 analysis for ${cost} credits?`)) {
      if (deductCredits(cost, `ELI15: ${stockName}`)) {
        showToast(cost);
        setHistory(prev => prev.map(s => s.id === stockId ? { ...s, eli15Unlocked: true } : s));
        setActiveTab('eli15');
      } else {
        alert("Not enough credits!");
      }
    }
  };

  const sortedHistory = [...history].sort((a, b) => b.timestamp - a.timestamp);
  const activeStockInfo = history.find(s => s.id === activeStockId);
  const isNewSearchMode = history.length > 0 && activeStockId === null;
  
  const mockData = activeStockInfo ? generateMockStockData(activeStockInfo.name) : null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', paddingTop: '80px', overflow: 'hidden' }}>
      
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

      {history.length > 0 && (
        <aside style={{ width: showSidebar ? '280px' : '0px', borderRight: showSidebar ? '1px solid var(--border)' : 'none', background: 'var(--bg-secondary)', padding: showSidebar ? '30px 20px' : '0', display: 'flex', flexDirection: 'column', transition: 'all 0.3s', overflow: 'hidden', whiteSpace: 'nowrap' }}>
          <button 
            onClick={() => setActiveStockId(null)}
            style={{ width: '100%', padding: '12px 16px', background: activeStockId === null ? 'var(--emerald)' : 'var(--bg-card)', color: activeStockId === null ? '#000' : 'var(--text-primary)', border: `1px solid ${activeStockId === null ? 'var(--emerald)' : 'var(--border)'}`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', marginBottom: '32px' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            New Analysis
          </button>

          <h3 style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px', fontWeight: 600 }}>History</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, overflowY: 'auto' }}>
            {sortedHistory.map(stock => (
              <button 
                key={stock.id}
                onClick={() => setActiveStockId(stock.id)}
                style={{ textAlign: 'left', padding: '12px 16px', borderRadius: '12px', border: '1px solid', borderColor: activeStockId === stock.id ? 'var(--emerald)' : 'transparent', background: activeStockId === stock.id ? 'var(--bg-card)' : 'transparent', color: activeStockId === stock.id ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: activeStockId === stock.id ? 600 : 500, cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseOver={e => {if(activeStockId !== stock.id) e.currentTarget.style.background = 'var(--bg-card)'}}
                onMouseOut={e => {if(activeStockId !== stock.id) e.currentTarget.style.background = 'transparent'}}
              >
                {stock.name}
              </button>
            ))}
          </div>
        </aside>
      )}

      <main style={{ flex: 1, position: 'relative', overflowY: 'auto' }}>
        
        {history.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px' }}>
            <button onClick={handleToggleSidebar} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>
          </div>
        )}

        {(history.length === 0 || isNewSearchMode) ? (
          <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 20px', position: 'relative' }}>
            <h1 style={{ fontSize: '42px', marginBottom: '16px', textAlign: 'center', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>Stock Analysis</h1>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '18px' }}>Enter a NSE/BSE ticker to instantly generate an AI decision card.</p>
            
            <div style={{ position: 'relative', background: 'var(--bg-card)', padding: '40px', borderRadius: '24px', border: '1px solid var(--border)', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
              {!isLoggedIn && (
                <div style={{ position: 'absolute', inset: 0, background: 'var(--card-glass)', backdropFilter: 'blur(8px)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: '24px' }}>
                  <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-bright)', padding: '32px', borderRadius: '16px', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', maxWidth: '320px' }}>
                    <h3 style={{ color: 'var(--text-primary)', marginBottom: '8px', fontSize: '20px' }}>Locked Feature</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '14px' }}>Sign in to analyze stocks.</p>
                    <button onClick={() => navigate('/signin')} className="btn-primary" style={{ padding: '12px 0', width: '100%', justifyContent: 'center', fontSize: '15px' }}>Sign In to Unlock</button>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <input 
                    type="text" 
                    placeholder="Search for a stock (e.g., TCS)" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                    style={{ width: '100%', padding: '18px 20px 18px 50px', borderRadius: '16px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontSize: '16px', outline: 'none' }}
                  />
                </div>
                <button onClick={() => handleAnalyze()} className="btn-primary" style={{ borderRadius: '16px', padding: '0 32px' }}>Analyze</button>
              </div>

              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Or analyze suggestions</p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {['Rajesh Exports', 'TCS', 'HDFC Bank', 'Zomato'].map(stock => (
                    <button 
                      key={stock} 
                      onClick={() => setQuery(stock)}
                      style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)', padding: '10px 20px', borderRadius: '12px', cursor: 'pointer', fontSize: '14px', transition: 'all 0.2s', fontWeight: 500 }}
                    >
                      {stock}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : mockData !== null && activeStockInfo !== undefined ? (
          <div style={{ padding: '60px 40px', maxWidth: '1000px', margin: '0 auto' }}>
            {/* Split UI Headers */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
              <div>
                <h1 style={{ fontSize: '32px', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {activeStockInfo.name}
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500, fontFamily: "'Inter', sans-serif" }}>· NSE · {mockData.sector}</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', margin: '8px 0 0 0', fontSize: '14px' }}>CMP {mockData.cmp} · 52W High {mockData.high52} · Low {mockData.low52} · Report as of Now</p>
              </div>
              
              {/* Tab Toggles */}
              <div style={{ display: 'flex', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '4px' }}>
                <button onClick={() => setActiveTab('decision')} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: activeTab === 'decision' ? 'var(--bg-secondary)' : 'transparent', color: activeTab === 'decision' ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>Decision Card</button>
                <button onClick={() => setActiveTab('report')} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: activeTab === 'report' ? 'var(--bg-secondary)' : 'transparent', color: activeTab === 'report' ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>Full Report</button>
                
                {activeStockInfo.eli15Unlocked ? (
                  <button onClick={() => setActiveTab('eli15')} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: activeTab === 'eli15' ? 'var(--bg-secondary)' : 'transparent', color: activeTab === 'eli15' ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>Explain Like I'm 15</button>
                ) : (
                  <button onClick={() => handleUnlockEli15(activeStockInfo.id)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px dashed var(--emerald)', background: 'transparent', color: 'var(--emerald)', fontWeight: 600, fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                    Unlock ELI15
                  </button>
                )}
              </div>
            </div>

            {/* TAB CONTENTS */}
            {activeTab === 'decision' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: mockData.verdictBg, border: `1px solid ${mockData.verdictColor}`, borderRadius: '16px', padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ color: mockData.verdictColor, opacity: 0.8, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Verdict</span>
                    <h2 style={{ color: mockData.verdictColor, fontSize: '42px', margin: '4px 0 0 0', fontFamily: "'Space Grotesk', sans-serif" }}>{mockData.verdict}</h2>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ color: mockData.verdictColor, opacity: 0.8, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Confidence</span>
                    <div style={{ width: '150px', height: '6px', background: 'rgba(0,0,0,0.2)', borderRadius: '4px', margin: '8px 0', overflow: 'hidden' }}>
                      <div style={{ width: `${mockData.verdictMeter}%`, height: '100%', background: mockData.verdictColor }}></div>
                    </div>
                    <div style={{ color: mockData.verdictColor, fontSize: '20px', fontWeight: 'bold' }}>{mockData.verdictMeter}%</div>
                  </div>
                </div>

                {/* Simulated Chart area */}
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px', height: '200px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>6-Month Price Trend</div>
                  <div style={{ flex: 1, position: 'relative', overflow: 'hidden', borderRadius: '8px' }}>
                    <svg viewBox="-5 -5 310 160" width="100%" height="100%" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
                      <path d={mockData.chartPath} fill="none" stroke={mockData.chartColor} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
                  <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '8px' }}>Revenue YoY</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>{mockData.revYoY}</div>
                    <div style={{ color: mockData.revGrowth.includes('+') ? 'var(--emerald)' : 'var(--red)', fontSize: '13px' }}>{mockData.revGrowth}</div>
                  </div>
                  <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '8px' }}>PAT YoY</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>{mockData.patYoY}</div>
                    <div style={{ color: mockData.patGrowth.includes('+') ? 'var(--emerald)' : 'var(--red)', fontSize: '13px' }}>{mockData.patGrowth}</div>
                  </div>
                  <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '8px' }}>EBITDA margin</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>{mockData.ebitda}</div>
                    <div style={{ color: mockData.ebitdaGrowth.includes('+') ? 'var(--emerald)' : 'var(--red)', fontSize: '13px' }}>{mockData.ebitdaGrowth}</div>
                  </div>
                  <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '8px' }}>Net Debt/EBITDA</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>{mockData.debt}</div>
                    <div style={{ color: mockData.verdictColor, fontSize: '13px' }}>{mockData.debtText}</div>
                  </div>
                </div>

                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '32px' }}>
                  <h3 style={{ color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px' }}>Key AI Insights</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {mockData.points.map((point, i) => (
                      <li key={i} style={{ display: 'flex', gap: '12px', color: 'var(--text-primary)', fontSize: '16px' }}>
                        <span style={{ color: mockData.verdictColor, marginTop: '6px' }}><div style={{width: 6, height: 6, borderRadius: '50%', background: mockData.verdictColor}}></div></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'report' && (
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '40px', minHeight: '500px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', borderBottom: '1px solid var(--border)', paddingBottom: '24px' }}>
                  <h2 style={{ fontSize: '24px', color: 'var(--text-primary)', margin: 0 }}>Institutional Research Report</h2>
                  <button className="btn-primary" style={{ padding: '10px 20px', fontSize: '14px', borderRadius: '8px' }}>Download PDF</button>
                </div>
                <div style={{ display: 'grid', gap: '24px', color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '15px' }}>
                  <div><strong style={{ color: 'var(--text-primary)' }}>1. Financial Analysis:</strong> The company's recent topline expansion has been closely monitored. Detailed scrutiny evaluates overheads versus trailing sector averages. Growth patterns currently reflect shifts in macro consumer environments.</div>
                  <div><strong style={{ color: 'var(--text-primary)' }}>2. Technical Posture:</strong> Momentum oscillators show defining divergence curves. Volume profiling indicates prominent structural shifts among DII distribution patterns over the last 3 quarters.</div>
                  <div><strong style={{ color: 'var(--text-primary)' }}>3. Peer Comparison:</strong> Analyzing market capitalization relative to sectoral peers reveals varied integration success metrics over the past 18 months, highlighting operational friction points.</div>
                  <div><strong style={{ color: 'var(--text-primary)' }}>4. Risk Factors:</strong> Management execution, capital allocation discipline, and global liquidity tightening present distinct forward-looking headwinds.</div>
                  <div><strong style={{ color: 'var(--text-primary)' }}>5. ESG Metrics:</strong> The recent sustainability report acknowledges the carbon pathway transitions, albeit tracing behind standard compliance expectations in the short-term aggregate framework.</div>
                </div>
              </div>
            )}

            {activeTab === 'eli15' && (
              <div style={{ background: 'linear-gradient(145deg, var(--bg-card), var(--bg-secondary))', border: '1px solid rgba(52, 211, 153, 0.3)', borderRadius: '16px', padding: '40px', minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ background: 'rgba(52, 211, 153, 0.1)', color: 'var(--emerald)', padding: '8px 16px', borderRadius: '20px', alignSelf: 'flex-start', marginBottom: '24px', fontWeight: 600, fontSize: '14px', border: '1px solid rgba(52, 211, 153, 0.2)' }}>Explain Like I'm 15</div>
                <h2 style={{ fontSize: '28px', color: 'var(--text-primary)', marginBottom: '24px', fontFamily: "'Space Grotesk', sans-serif" }}>"Imagine playing Monopoly, but the rules keep changing."</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '18px', lineHeight: '1.6', marginBottom: '16px' }}>This company acts like a gigantic store. They make lots of money through sales, but when it comes time to pay the bills, almost everything disappears because things are too expensive to run!</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '18px', lineHeight: '1.6' }}>If it's red and says avoid, it means the store is borrowing too much money. If it's green, it means they're doing a great job keeping profits up without borrowing!</p>
              </div>
            )}
          </div>
        ) : null}
      </main>
    </div>
  );
};
