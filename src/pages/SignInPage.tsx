import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const SignInPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    login();
    navigate('/post-signin');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden', padding: '20px' }}>
      
      {/* Background Ambience */}
      <div style={{ position: 'absolute', width: '800px', height: '800px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'radial-gradient(circle, var(--emerald) 0%, transparent 50%)', opacity: 0.1, filter: 'blur(80px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")', backgroundSize: '60px 60px', opacity: 0.5, pointerEvents: 'none' }}></div>

      {/* Floating Elements to fill space */}
      <div style={{ position: 'absolute', top: '20%', left: '10%', background: 'var(--bg-card)', border: '1px solid var(--border)', padding: '16px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', transform: 'rotate(-5deg)', opacity: 0.8, pointerEvents: 'none', animation: 'float 6s ease-in-out infinite' }}>
        <div style={{ background: 'rgba(52, 211, 153, 0.1)', padding: '10px', borderRadius: '12px', color: 'var(--emerald)' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        </div>
        <div>
          <div style={{ fontSize: '13px', fontWeight: 'bold' }}>Save 90% Time</div>
          <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Instant Document AI</div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '25%', right: '10%', background: 'var(--bg-card)', border: '1px solid var(--border)', padding: '16px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', transform: 'rotate(5deg)', opacity: 0.8, pointerEvents: 'none', animation: 'float 8s ease-in-out infinite reverse' }}>
        <div style={{ background: 'rgba(52, 211, 153, 0.1)', padding: '10px', borderRadius: '12px', color: 'var(--emerald)' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
        </div>
        <div>
          <div style={{ fontSize: '13px', fontWeight: 'bold' }}>Deep Analysis</div>
          <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Actionable Decision Cards</div>
        </div>
      </div>

      <div style={{ position: 'absolute', top: '15%', right: '15%', opacity: 0.2, animation: 'float 10s ease-in-out infinite' }}>
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="1"><path d="M20 6L9 17l-5-5"/></svg>
      </div>

      {/* Main Login Form */}
      <div style={{ background: 'var(--bg-card)', padding: '50px', borderRadius: '24px', border: '1px solid var(--border)', textAlign: 'center', maxWidth: '440px', width: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.2)', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'inline-flex', padding: '12px', background: 'var(--bg-secondary)', borderRadius: '16px', marginBottom: '24px', border: '1px solid var(--border)' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="var(--emerald)" opacity="0.9"/>
            <path d="M2 17L12 22L22 17" stroke="var(--emerald)" strokeWidth="2" strokeLinecap="round"/>
            <path d="M2 12L12 17L22 12" stroke="var(--emerald)" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <h2 style={{ fontSize: '32px', marginBottom: '12px', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>Sign in to Fintur</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '15px' }}>Claim your welcome credits to unlock AI analysis, portfolio diagnostics, and financial advisory.</p>
        
        <button onClick={handleGoogleLogin} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '16px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }} onMouseOver={e => {e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--emerald)'}} onMouseOut={e => {e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border)'}}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>
      </div>
      
      <style>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(var(--rot, 0deg)); }
          50% { transform: translateY(-15px) rotate(var(--rot, 0deg)); }
          100% { transform: translateY(0) rotate(var(--rot, 0deg)); }
        }
      `}</style>
    </div>
  );
};
