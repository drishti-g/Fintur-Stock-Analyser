import React from 'react';

export const ExplainSections: React.FC = () => {
  return (
    <>
      {/* NEW SECTION 1: Stock Analysis Explained */}
      <section className="explain-section" id="explain-stock">
        <div className="explain-inner reveal">
          <div className="explain-text">
            <div className="section-label">01. Stock Analysis</div>
            <h2 className="section-title">Institutional grade research, packed into a card.</h2>
            <p className="section-sub">
              Traditional reports span thousands of pages. Fintur reads them using advanced Document AI, synthesizes the core drivers, and presents a visual 'Decision Card'. Get an instant verdict, key fundamental metric shifts, and highlighted risk flags in a unified, instantly accessible view.
            </p>
          </div>
          <div className="explain-visual">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '20px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '22px', fontWeight: 'bold', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>ETERNAL</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>· NSE · IT Services</div>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>CMP ₹2,140</div>
              </div>
              
              <div style={{ background: 'rgba(52, 211, 153, 0.1)', border: '1px solid #34d399', borderRadius: '12px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ color: '#34d399', opacity: 0.8, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Verdict</span>
                  <h2 style={{ color: '#34d399', fontSize: '28px', margin: '2px 0 0 0', fontFamily: "'Space Grotesk', sans-serif" }}>BUY</h2>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: '#34d399', opacity: 0.8, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Confidence</span>
                  <div style={{ width: '80px', height: '4px', background: 'rgba(0,0,0,0.2)', borderRadius: '4px', margin: '6px 0', overflow: 'hidden' }}>
                    <div style={{ width: '87%', height: '100%', background: '#34d399' }}></div>
                  </div>
                  <div style={{ color: '#34d399', fontSize: '16px', fontWeight: 'bold' }}>87%</div>
                </div>
              </div>

              {/* Fake Chart */}
              <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px', height: '80px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '10px', marginBottom: '8px' }}>6-Month Trend</div>
                <svg viewBox="-5 -5 210 50" width="100%" height="100%" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0 }}>
                  <path d="M0,35 Q15,30 30,25 T60,15 T90,5 T120,15 T150,5 T180,0 T200,5" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '10px', marginBottom: '4px' }}>Revenue YoY</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '16px', fontWeight: 'bold' }}>₹2.3L Cr</div>
                  <div style={{ color: 'var(--emerald)', fontSize: '11px' }}>+16.5%</div>
                </div>
                <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '10px', marginBottom: '4px' }}>Net Debt/EBITDA</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '16px', fontWeight: 'bold' }}>0.1x</div>
                  <div style={{ color: '#34d399', fontSize: '11px' }}>Strong balance sheet</div>
                </div>
              </div>

              {/* Fake Insights */}
              <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px' }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '10px', textTransform: 'uppercase', marginBottom: '8px' }}>Key Insights</div>
                <div style={{ display: 'flex', gap: '8px', fontSize: '12px', color: 'var(--text-primary)', marginBottom: '6px' }}>
                  <div style={{width: 4, height: 4, borderRadius: '50%', background: '#34d399', marginTop: 5, flexShrink: 0}}></div>
                  <span>Consistent revenue growth over last 5 quarters.</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', fontSize: '12px', color: 'var(--text-primary)' }}>
                  <div style={{width: 4, height: 4, borderRadius: '50%', background: '#34d399', marginTop: 5, flexShrink: 0}}></div>
                  <span>Institutional buying detected via block deals.</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: Portfolio Doctor Explained */}
      <section className="explain-section alt" id="explain-portfolio">
        <div className="explain-inner reveal">
          <div className="explain-visual">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '20px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}>
              
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ position: 'relative', width: '80px', height: '80px', borderRadius: '50%', background: 'conic-gradient(var(--emerald) 72%, var(--bg-secondary) 0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '64px', height: '64px', background: 'var(--bg-card)', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '24px', fontWeight: 'bold' }}>72</span>
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>Portfolio Health</h3>
                  <div style={{ fontSize: '14px', color: 'var(--emerald)', background: 'rgba(52,211,153,0.1)', padding: '4px 10px', borderRadius: '12px', display: 'inline-block', fontWeight: 600 }}>Fair Condition</div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.05em' }}>Actionable Steps</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)', padding: '12px', borderRadius: '8px', fontSize: '13px', color: 'var(--red)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <span style={{ fontSize: '16px' }}>⚠️</span> 
                    <span>Overexposed: High concentration in Tech sector (45%)</span>
                  </div>
                  <div style={{ background: 'rgba(52, 211, 153, 0.1)', border: '1px solid rgba(52, 211, 153, 0.2)', padding: '12px', borderRadius: '8px', fontSize: '13px', color: 'var(--emerald)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <span style={{ fontSize: '16px' }}>💡</span> 
                    <span>Rebalance: Move 15% from Tech entirely to FMCG</span>
                  </div>
                </div>
              </div>

              {/* Fake Type Bar */}
              <div style={{ marginTop: '4px' }}>
                <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '16px', padding: '12px 16px', fontSize: '13px', color: 'var(--text-dim)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Ask Portfolio Doctor...</span>
                  <div style={{ width: '28px', height: '28px', background: 'var(--emerald)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
          <div className="explain-text">
            <div className="section-label">02. Portfolio Doctor</div>
            <h2 className="section-title">Diagnose and heal your investments.</h2>
            <p className="section-sub">
              Your portfolio might be carrying hidden risks. Upload your holdings, and Fintur will scan for sectoral overexposure, highlight underperforming assets, and provide actionable rebalancing strategies. Optimize your weightings to handle market volatility with ease.
            </p>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: Financial Advisor Explained */}
      <section className="explain-section" id="explain-advisor">
        <div className="explain-inner reveal">
          <div className="explain-text">
            <div className="section-label">03. Financial Advisor</div>
            <h2 className="section-title">A personal wealth manager in your pocket.</h2>
            <p className="section-sub">
              Share your income, goals, and risk appetite through a natural conversational interface. The Fintur Advisor processes your unique financial footprint and builds a personalized, step-by-step investment plan — telling you exactly how to split your savings across asset classes to hit your milestones.
            </p>
          </div>
          <div className="explain-visual">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '20px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', height: '320px' }}>
              <div style={{ padding: '16px', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '36px', height: '36px', background: 'var(--emerald)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{color: '#000', fontWeight: 'bold'}}>AI</span></div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 'bold', color: 'var(--text-primary)' }}>Fintur Advisor</div>
                  <div style={{ fontSize: '11px', color: 'var(--emerald)', fontWeight: 600 }}>• Online</div>
                </div>
              </div>
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                <div style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', padding: '12px 16px', borderRadius: '16px 16px 16px 4px', fontSize: '13px', maxWidth: '85%', alignSelf: 'flex-start', border: '1px solid var(--border)' }}>I'll build your plan. What's your monthly income?</div>
                <div style={{ background: 'var(--emerald-deep)', color: '#fff', padding: '12px 16px', borderRadius: '16px 16px 4px 16px', fontSize: '13px', maxWidth: '85%', alignSelf: 'flex-end', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>₹1.2L/month. Want a house in 5 years.</div>
                <div style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', padding: '12px 16px', borderRadius: '16px 16px 16px 4px', fontSize: '13px', maxWidth: '85%', alignSelf: 'flex-start', border: '1px solid var(--border)' }}>Plan Ready:<br/><br/>• Equity MF: 40%<br/>• Debt/FD: 25%<br/>• Direct Stocks: 20%</div>
              </div>
              <div style={{ padding: '16px', borderTop: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
                <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '24px', padding: '12px 16px', fontSize: '13px', color: 'var(--text-dim)' }}>Type your message...</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 4: ELI15 Explained */}
      <section className="explain-section alt" id="explain-eli15">
        <div className="explain-inner reveal">
          <div className="explain-visual">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '20px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}>
              
              <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', padding: '16px', borderRadius: '12px', position: 'relative' }}>
                <div style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>Original Report Extract</div>
                <div style={{ fontSize: '13px', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: '1.6' }}>"EBITDA margin compression driven by escalated CAC and aggressive market penetration tactics scaling past optimum ROI."</div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0' }}>
                <div style={{ background: 'rgba(52, 211, 153, 0.1)', color: 'var(--emerald)', padding: '8px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(52, 211, 153, 0.3)' }}>
                  ✨ ELI15 Translated
                </div>
              </div>

              <div style={{ background: 'rgba(52, 211, 153, 0.05)', border: '1px solid var(--emerald)', padding: '20px', borderRadius: '12px' }}>
                <div style={{ fontSize: '15px', color: 'var(--text-primary)', lineHeight: '1.6', fontWeight: 500 }}>"They are spending entirely too much on ads to grab new users, which is currently hurting their actual profits."</div>
              </div>

            </div>
          </div>
          <div className="explain-text">
            <div className="section-label">04. Explain Like I'm 15</div>
            <h2 className="section-title">Finance, translated.</h2>
            <p className="section-sub">
              Finance has a language barrier. Fintur shatters it. Toggle ELI15 mode on any report to instantly translate complex jargon, intricate balance sheet ratios, and corporate speak into simple, everyday analogies that anyone can understand and act upon.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
