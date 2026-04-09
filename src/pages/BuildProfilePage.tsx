import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const BuildProfilePage: React.FC = () => {
  const { hasProfile, userProfile, setHasProfile } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: userProfile?.name || '',
    age: userProfile?.age || '',
    occupation: userProfile?.occupation || '',
    goal: userProfile?.goal || 'Wealth Creation'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasProfile(true, formData);
    navigate(hasProfile ? '/profile' : '/#features');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', minHeight: '100vh', background: 'var(--bg-primary)', padding: '140px 20px' }}>
      
      <div style={{ position: 'absolute', top: '100px', left: '-100px', width: '300px', height: '300px', background: 'radial-gradient(circle, var(--emerald), transparent 70%)', opacity: 0.1, filter: 'blur(50px)', borderRadius: '50%' }}></div>

      <div style={{ background: 'var(--bg-card)', padding: '50px', borderRadius: '24px', border: '1px solid var(--border)', maxWidth: '500px', width: '100%', position: 'relative', zIndex: 2, boxShadow: '0 20px 60px rgba(0,0,0,0.06)' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '12px', color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
          {hasProfile ? 'Edit Your Profile' : 'Build Your Profile'}
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>This helps the Financial Advisor personalize its strategy recommendations for you.</p>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>Full Name</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '14px 18px', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontSize: '15px', outline: 'none' }} onFocus={e => e.target.style.borderColor = 'var(--emerald)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
          </div>

          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>Age</label>
              <input required type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} style={{ width: '100%', padding: '14px 18px', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontSize: '15px', outline: 'none' }} onFocus={e => e.target.style.borderColor = 'var(--emerald)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
            </div>
            <div style={{ flex: 2 }}>
              <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>Occupation</label>
              <input required type="text" value={formData.occupation} onChange={e => setFormData({...formData, occupation: e.target.value})} style={{ width: '100%', padding: '14px 18px', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontSize: '15px', outline: 'none' }} onFocus={e => e.target.style.borderColor = 'var(--emerald)'} onBlur={e => e.target.style.borderColor = 'var(--border)'} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>Primary Goal</label>
            <select value={formData.goal} onChange={e => setFormData({...formData, goal: e.target.value})} style={{ width: '100%', padding: '14px 18px', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontSize: '15px', outline: 'none', appearance: 'none' }} onFocus={e => e.target.style.borderColor = 'var(--emerald)'} onBlur={e => e.target.style.borderColor = 'var(--border)'}>
              <option>Wealth Creation</option>
              <option>Retirement Planning</option>
              <option>Preserving Capital</option>
              <option>Short-Term Returns</option>
            </select>
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '16px', padding: '16px', borderRadius: '12px', justifyContent: 'center' }}>
            {hasProfile ? 'Save Changes' : 'Save Profile & Explore Fintur'}
          </button>
        </form>
      </div>
    </div>
  );
};
