import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const ProfilePage: React.FC = () => {
  const { userProfile, hasProfile, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isLoggedIn) {
      navigate('/signin');
    } else if (!hasProfile) {
      navigate('/build-profile');
    }
  }, [isLoggedIn, hasProfile, navigate]);

  if (!userProfile) return null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '100px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: '800px', height: '800px', top: '-20%', right: '-10%', background: 'radial-gradient(circle, var(--emerald) 0%, transparent 60%)', opacity: 0.05, filter: 'blur(80px)', pointerEvents: 'none' }} />
      
      <div style={{ background: 'var(--bg-card)', borderRadius: '32px', border: '1px solid var(--border)', maxWidth: '800px', width: '90%', position: 'relative', zIndex: 2, boxShadow: '0 20px 60px rgba(0,0,0,0.1)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        
        {/* Banner header */}
        <div style={{ background: 'linear-gradient(135deg, rgba(52,211,153,0.1) 0%, rgba(52,211,153,0.01) 100%)', height: '160px', padding: '40px', position: 'relative', borderBottom: '1px solid var(--border)' }}>
          <button onClick={() => navigate('/build-profile')} style={{ position: 'absolute', top: '30px', right: '30px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border)', padding: '10px 20px', borderRadius: '12px', cursor: 'pointer', fontWeight: 600, fontSize: '14px', display: 'flex', gap: '8px', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            Edit Profile
          </button>
        </div>

        <div style={{ padding: '0 40px 50px 40px', position: 'relative' }}>
          {/* Avatar overlap */}
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'var(--bg-primary)', border: '4px solid var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', color: 'var(--emerald)', fontWeight: 'bold', marginTop: '-60px', marginBottom: '24px', zIndex: 5, position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
            {userProfile.name.charAt(0).toUpperCase()}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 250px', gap: '40px' }}>
            {/* Left Col - Core details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <h2 style={{ fontSize: '36px', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif", margin: '0 0 8px 0', lineHeight: 1.1 }}>{userProfile.name}</h2>
                <div style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>Fintur Early Adopter</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '20px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Age</div>
                  <div style={{ fontSize: '24px', color: 'var(--text-primary)', fontWeight: 600 }}>{userProfile.age} yrs</div>
                </div>
                <div style={{ background: 'var(--bg-secondary)', padding: '20px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Occupation</div>
                  <div style={{ fontSize: '18px', color: 'var(--text-primary)', fontWeight: 600, wordBreak: 'break-word', lineHeight: 1.2 }}>{userProfile.occupation}</div>
                </div>
              </div>

              <div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>Primary Goal</div>
                <div style={{ background: 'rgba(52, 211, 153, 0.05)', border: '1px solid rgba(52, 211, 153, 0.2)', display: 'inline-block', padding: '12px 20px', borderRadius: '12px', color: 'var(--emerald)', fontWeight: 600, fontSize: '16px' }}>{userProfile.goal}</div>
              </div>
            </div>

            {/* Right Col - Meta stats */}
            <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <div style={{ color: 'var(--text-dim)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Account Status</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--emerald)', fontSize: '14px', fontWeight: 600 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                  Verified
                </div>
              </div>
              
              <div>
                <div style={{ color: 'var(--text-dim)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Risk Profile</div>
                <div style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 500 }}>Moderately Aggressive</div>
              </div>

              <div>
                <div style={{ color: 'var(--text-dim)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>AI Personalization</div>
                <div style={{ width: '100%', height: '4px', background: 'var(--border)', borderRadius: '2px', marginTop: '8px' }}>
                  <div style={{ width: '85%', height: '100%', background: 'var(--emerald)', borderRadius: '2px' }}></div>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--emerald)', marginTop: '6px', fontWeight: 600 }}>High alignment</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
