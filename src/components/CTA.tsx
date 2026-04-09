import React from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

export const CTA: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  return (
    <section className="cta-section" id="cta">
      <div className="cta-inner" style={{ background: 'transparent', border: 'none', padding: '40px' }}>
        <div className="section-label reveal">Get Started</div>
        <h2 className="section-title reveal" style={{ textAlign: 'center' }}>Ready to make smarter<br />investment decisions?</h2>
        <div className="cta-actions reveal" style={{ marginTop: '32px' }}>
          {isLoggedIn ? (
            <a href="#features" className="btn-primary btn-large" style={{ textDecoration: 'none', display: 'inline-flex' }}>
              <span>Explore Features</span>
            </a>
          ) : (
            <button onClick={() => navigate('/signin')} className="btn-primary btn-large">
              <span>Get Started</span>
            </button>
          )}
        </div>
        <p className="cta-disclaimer reveal">Fintur is an educational and decision-support tool. Not a SEBI-registered investment advisor. All outputs carry appropriate disclaimers.</p>
      </div>
    </section>
  );
};
