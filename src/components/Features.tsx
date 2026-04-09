import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Features: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="features-section" id="features">
      <div className="features-inner">
        <div className="features-header reveal">
          <div className="section-label">What Fintur Offers</div>
          <h2 className="section-title">Four features.<br />One decision engine.</h2>
          <p className="section-sub">From deep stock research to personal financial advisory — Fintur covers every angle of your investment journey.</p>
        </div>

        <div className="features-grid">
          {/* Feature 1: Stock Analysis */}
          <div className="feature-card reveal" style={{ transitionDelay: '0.1s', cursor: 'pointer' }} onClick={() => navigate('/stock-analysis')}>
            <div className="feature-icon-wrap">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 21H4.6c-.56 0-.84 0-1.054-.109a1 1 0 0 1-.437-.437C3 20.24 3 19.96 3 19.4V3"/>
                <path d="m7 14 4-4 4 4 6-6"/>
              </svg>
            </div>
            <h3 className="feature-title">Stock Analysis</h3>
            <p className="feature-desc">Enter any NSE or BSE ticker. Fintur reads annual reports, financials, technicals, and management commentary — then produces a visual decision card with a clear verdict.</p>
            <div className="feature-tags">
              <span className="ftag">Annual Reports</span>
              <span className="ftag">Technicals</span>
              <span className="ftag">Document AI</span>
            </div>
          </div>

          {/* Feature 2: Portfolio Doctor */}
          <div className="feature-card reveal" style={{ transitionDelay: '0.2s', cursor: 'pointer' }} onClick={() => navigate('/portfolio-doctor')}>
            <div className="feature-icon-wrap doctor">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12h6m-3-3v6m-7 4h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z"/>
              </svg>
            </div>
            <h3 className="feature-title">Portfolio Doctor</h3>
            <p className="feature-desc">Upload your stock and mutual fund holdings. Fintur scans for overexposure, sector concentration, and delivers rebalance suggestions with a portfolio health score.</p>
            <div className="feature-tags">
              <span className="ftag">Health Score</span>
              <span className="ftag">Rebalance</span>
            </div>
          </div>

          {/* Feature 3: Financial Advisor */}
          <div className="feature-card reveal" style={{ transitionDelay: '0.3s', cursor: 'pointer' }} onClick={() => navigate('/financial-advisor')}>
            <div className="feature-icon-wrap advisor">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/>
              </svg>
            </div>
            <h3 className="feature-title">Financial Advisor</h3>
            <p className="feature-desc">A conversational AI chatbot that collects your financial picture and returns 'Your personal investment plan' — a percentage split tailored to your income, goals, and timeline.</p>
            <div className="feature-tags">
              <span className="ftag">Chatbot</span>
              <span className="ftag">Goal-based</span>
            </div>
          </div>

          {/* Feature 4: ELI15 */}
          <div className="feature-card reveal" style={{ transitionDelay: '0.4s', cursor: 'pointer' }} onClick={() => navigate('/stock-analysis?eli15=true')}>
            <div className="feature-icon-wrap eli15">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/>
              </svg>
            </div>
            <h3 className="feature-title">Explain Like I'm 15</h3>
            <p className="feature-desc">One button rewrites the entire analysis in plain, jargon-free language. No financial background required. This is Fintur's most emotionally resonant feature.</p>
            <div className="eli15-example">
              <div className="eli15-quote">"It's like a shop selling more stuff than ever, but somehow making less money each year."</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
