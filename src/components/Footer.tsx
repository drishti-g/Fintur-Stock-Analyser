import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="logo" style={{ marginBottom: '12px' }}>
            <div className="logo-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#logoGrad2)" opacity="0.9"/>
                <path d="M2 17L12 22L22 17" stroke="url(#logoGrad2)" strokeWidth="2" strokeLinecap="round"/>
                <path d="M2 12L12 17L22 12" stroke="url(#logoGrad2)" strokeWidth="2" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="logoGrad2" x1="2" y1="2" x2="22" y2="22">
                    <stop stopColor="#34d399"/>
                    <stop offset="1" stopColor="#059669"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="logo-text">Fin<span className="logo-accent">tur</span></span>
          </div>
          <p className="footer-tagline">Decision, not Information.<br />AI-powered investment decisions for Indian markets.</p>
        </div>
        <div className="footer-links-grid">
          <div className="footer-col">
            <div className="footer-col-title">Product</div>
            <a href="#explain-stock">Stock Analysis</a>
            <a href="#explain-eli15">ELI15 Mode</a>
            <a href="#explain-portfolio">Portfolio Doctor</a>
            <a href="#explain-advisor">Financial Advisor</a>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Company</div>
            <a href="#">About</a>
            <a href="#">Pricing</a>
            <a href="#">Blog</a>
            <a href="#">Contact</a>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Legal</div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Disclaimer</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Fintur. All rights reserved.</span>
        <span>Made for Indian retail investors</span>
      </div>
    </footer>
  );
};
