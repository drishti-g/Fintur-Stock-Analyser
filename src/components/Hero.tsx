import React from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-glow-1"></div>
        <div className="hero-glow-2"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          <span>Your Gateway to Smarter Financial Decisions</span>
        </div>

        <h1>
          Redefining the Next Era<br />
          of <em><span id="typewriter-text">Digital</span><span className="typewriter-cursor"></span></em> Finance
        </h1>

        <p className="hero-sub">
          Retail investors don't fail because of lack of information — they fail because they don't know what
          decision to take. Fintur tells you exactly what to do with any stock.
        </p>

        <div className="hero-actions" style={{ marginTop: '32px' }}>
          {isLoggedIn ? (
            <a href="#features" className="btn-primary" style={{ padding: '18px 54px', fontSize: '17px', minWidth: '280px', justifyContent: 'center', letterSpacing: '0.5px', display: 'inline-flex', textDecoration: 'none' }}>
              <span>Explore Features</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          ) : (
            <button onClick={() => navigate('/signin')} className="btn-primary" style={{ padding: '18px 54px', fontSize: '17px', minWidth: '280px', justifyContent: 'center', letterSpacing: '0.5px' }}>
              <span>Get Started Now</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Floating stats */}
      <div className="hero-floating-cards">
        <div className="float-card fc-1 reveal">
          <div className="fc-label">AI Confidence</div>
          <div className="fc-value">87<span className="fc-unit">%</span></div>
          <div className="fc-bar"><div className="fc-bar-fill" style={{ width: '87%' }}></div></div>
        </div>
        <div className="float-card fc-2 reveal" style={{ transitionDelay: '0.15s' }}>
          <div className="fc-label">Verdict</div>
          <div className="fc-verdict buy">BUY</div>
          <div className="fc-sub">Strong fundamentals</div>
        </div>
        <div className="float-card fc-3 reveal" style={{ transitionDelay: '0.3s' }}>
          <div className="fc-label">Risk Flags</div>
          <div className="fc-risk-pills">
            <span className="risk-pill low">Valuation</span>
            <span className="risk-pill med">Governance</span>
          </div>
        </div>
      </div>
    </section>
  );
};
