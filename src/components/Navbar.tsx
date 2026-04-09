import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { isLoggedIn, credits, hasProfile, logout } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    // Initial theme set globally 
    const savedTheme = localStorage.getItem('fintur-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  return (
    <nav id="navbar">
      <div className="nav-inner">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#logoGrad)" opacity="0.9"/>
              <path d="M2 17L12 22L22 17" stroke="url(#logoGrad)" strokeWidth="2" strokeLinecap="round"/>
              <path d="M2 12L12 17L22 12" stroke="url(#logoGrad)" strokeWidth="2" strokeLinecap="round"/>
              <defs>
                <linearGradient id="logoGrad" x1="2" y1="2" x2="22" y2="22">
                  <stop stopColor="#34d399"/>
                  <stop offset="1" stopColor="#059669"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="logo-text">Fin<span className="logo-accent">tur</span></span>
        </Link>

        <div className="nav-links">
          <Link to="/" title="Home" style={{ display: 'flex', alignItems: 'center', padding: '0 8px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </Link>
          <Link to="/#features">Features</Link>
          <div className="nav-dropdown">
            <a href="#" className="dropbtn">Explore <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="dd-icon"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2"/></svg></a>
            <div className="nav-dropdown-content">
              <Link to="/stock-analysis">Stock Analysis</Link>
              <Link to="/portfolio-doctor">Portfolio Doctor</Link>
              <Link to="/financial-advisor">Financial Advisor</Link>
              <Link to="/stock-analysis?eli15=true">Explain Like I'm 15</Link>
            </div>
          </div>
          <Link to="/#userflow">How It Works</Link>
          <Link to="/#pricing">Pricing</Link>
        </div>

        <div className="nav-actions" style={{ marginLeft: 'auto', paddingLeft: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => {
            const nextTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('fintur-theme', nextTheme);
            // We use a small re-render hack if needed, or simply let CSS handle it
          }} className="theme-toggle" id="theme-toggle" aria-label="Toggle light/dark mode" title="Toggle theme">
            <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
            <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </button>
          
          {isLoggedIn ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Link to="/wallet" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(52, 211, 153, 0.1)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(52, 211, 153, 0.3)', cursor: 'pointer', transition: 'all 0.2s' }}>
                <span style={{ fontSize: '13px', color: 'var(--emerald)', fontWeight: 600 }}>Wallet: {credits} Cr</span>
              </Link>
              
              <Link to="/profile" title="Profile" style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </Link>

              <button onClick={() => { logout(); navigate('/'); }} style={{ fontSize: '13px', color: 'var(--text-dim)', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                Logout
              </button>
            </div>
          ) : (
            <button onClick={() => navigate('/signin')} className="nav-cta">
              Sign In
            </button>
          )}
        </div>

        <button className="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
};
