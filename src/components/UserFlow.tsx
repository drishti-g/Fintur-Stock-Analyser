import React from 'react';

export const UserFlow: React.FC = () => {
  return (
    <section className="userflow-section" id="userflow">
      <div className="userflow-inner reveal">
        <div className="section-label" style={{ textAlign: 'center' }}>The Platform Flow</div>
        <h2 className="section-title" style={{ textAlign: 'center' }}>How you grow with Fintur</h2>
        
        <div className="uf-chart">
          <div className="uf-step">
            <div className="uf-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/></svg>
            </div>
            <div>
              <div className="uf-title">1. Profile Creation</div>
              <div className="uf-desc">Input your basic details to establish your foundational investor profile and personalized financial metrics.</div>
            </div>
          </div>

          <div className="uf-connector"></div>

          <div className="uf-step">
            <div className="uf-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
            <div>
              <div className="uf-title">2. Discovery</div>
              <div className="uf-desc">Search for prospective stocks or upload your existing portfolio holdings for deep scanning.</div>
            </div>
          </div>

          <div className="uf-connector"></div>

          <div className="uf-step">
            <div className="uf-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <div>
              <div className="uf-title">3. Engine Processing</div>
              <div className="uf-desc">Fintur's proprietary Document AI reads reports, crunches numbers, and flags structural risks.</div>
            </div>
          </div>

          <div className="uf-connector"></div>

          <div className="uf-step">
            <div className="uf-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3"/></svg>
            </div>
            <div>
              <div className="uf-title">4. Clear Decisions</div>
              <div className="uf-desc">Receive definitive verdicts, health scores, and an actionable roadmap forward.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
