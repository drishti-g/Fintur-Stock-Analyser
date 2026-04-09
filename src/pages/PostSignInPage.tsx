import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const PostSignInPage: React.FC = () => {
  const { setHasProfile, credits } = useAuth();
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowToast(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleBuildProfile = () => {
    navigate('/build-profile');
  };

  const handleDoLater = () => {
    navigate('/#features');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--bg-primary)', padding: '20px' }}>
      
      {showToast && (
        <div style={{ position: 'fixed', top: '30px', background: 'rgba(52, 211, 153, 0.1)', border: '1px solid var(--emerald)', padding: '16px 24px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px', zIndex: 100, animation: 'fadeDown 0.5s ease-out, fadeOut 0.5s ease-in 2.5s forwards' }}>
          <div style={{ background: 'var(--emerald)', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"></path></svg>
          </div>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '15px' }}>Sign in complete!</span>
          <style>
            {`
              @keyframes fadeDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
              @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; pointer-events: none; } }
            `}
          </style>
        </div>
      )}

      <div style={{ background: 'var(--bg-card)', padding: '50px', borderRadius: '24px', border: '1px solid var(--border)', textAlign: 'center', maxWidth: '460px', width: '100%', position: 'relative', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.1)' }}>
        
        {/* Glow effect */}
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '250px', height: '250px', background: 'radial-gradient(circle, var(--emerald), transparent 70%)', opacity: 0.15, filter: 'blur(40px)', borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-100px', left: '-100px', width: '250px', height: '250px', background: 'radial-gradient(circle, var(--teal), transparent 70%)', opacity: 0.1, filter: 'blur(40px)', borderRadius: '50%' }}></div>

        <h2 style={{ fontSize: '32px', marginBottom: '16px', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>Welcome to Fintur</h2>
        
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--emerald)', padding: '16px', borderRadius: '16px', marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(52, 211, 153, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--emerald)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <p style={{ color: 'var(--text-secondary)', margin: 0, textAlign: 'left', lineHeight: '1.4' }}>We've added <strong style={{color: 'var(--emerald)'}}>{credits} free credits</strong><br/>to your wallet!</p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative', zIndex: 2 }}>
          <button onClick={handleBuildProfile} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '18px', fontSize: '16px', borderRadius: '12px' }}>
            Build Financial Profile
          </button>
          
          <button onClick={handleDoLater} style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid transparent', background: 'transparent', color: 'var(--text-secondary)', fontSize: '15px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s ease' }} onMouseOver={e => {e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg-secondary)';}} onMouseOut={e => {e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'transparent';}}>
            I'll do it later
          </button>
        </div>
      </div>
    </div>
  );
};
