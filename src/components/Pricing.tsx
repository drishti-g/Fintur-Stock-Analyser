import React from 'react';
import { Link } from 'react-router-dom';

export const Pricing: React.FC = () => {
  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-inner reveal">
        <div className="section-label" style={{ textAlign: 'center' }}>Pricing</div>
        <h2 className="section-title" style={{ textAlign: 'center' }}>Simple, credit-based pricing</h2>
        <p className="section-sub" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>
          Buy credits that get stored in your secure wallet. Every time you use a feature, credits are used seamlessly. No subscriptions.
        </p>
        <div style={{ position: 'relative', width: '100%', height: '550px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          
          <div style={{ position: 'absolute', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--emerald) 0%, transparent 50%)', opacity: 0.05, filter: 'blur(40px)', zIndex: 1 }} />

          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '24px', padding: '40px', width: '320px', textAlign: 'center', zIndex: 10, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
             <h3 style={{fontSize: '20px', marginBottom: '8px', color: 'var(--text-primary)'}}>Start with a Full Wallet</h3>
             <div style={{ fontSize: '64px', fontWeight: 'bold', color: 'var(--emerald)', lineHeight: 1 }}>500<span style={{fontSize: '18px', color: 'var(--text-dim)', marginLeft: '6px', fontWeight: 'normal'}}>Cr</span></div>
             <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: '20px 0 32px' }}>Unlock every agent, feature, and translation instantly without recurring subscriptions.</p>
             <Link to="/wallet" className="btn-primary" style={{ display: 'flex', justifyContent: 'center', textDecoration: 'none', padding: '16px' }}>Manage Wallet</Link>
          </div>

          <div style={{ position: 'absolute', top: '10%', left: '10%', background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px', width: '240px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 5, transform: 'rotate(-4deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
                <div style={{ position: 'absolute', right: '15px', top: '15px', fontSize: '32px', opacity: 0.1 }}>📊</div>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>Stock Analysis</div>
                <div style={{ fontSize: '24px', color: 'var(--text-primary)', fontWeight: 'bold' }}>10 <span style={{fontSize: '12px', color:'var(--emerald)', fontWeight:'normal'}}>Cr / run</span></div>
          </div>

          <div style={{ position: 'absolute', top: '15%', right: '10%', background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px', width: '240px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 5, transform: 'rotate(6deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
                <div style={{ position: 'absolute', right: '15px', top: '15px', fontSize: '32px', opacity: 0.1 }}>🩺</div>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>Portfolio Doctor</div>
                <div style={{ fontSize: '24px', color: 'var(--text-primary)', fontWeight: 'bold' }}>20 <span style={{fontSize: '12px', color:'var(--emerald)', fontWeight:'normal'}}>Cr / scan</span></div>
          </div>

          <div style={{ position: 'absolute', bottom: '10%', left: '15%', background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px', width: '240px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 5, transform: 'rotate(3deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
                <div style={{ position: 'absolute', right: '15px', top: '15px', fontSize: '32px', opacity: 0.1 }}>💬</div>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>Financial Advisor</div>
                <div style={{ fontSize: '24px', color: 'var(--text-primary)', fontWeight: 'bold' }}>15 <span style={{fontSize: '12px', color:'var(--emerald)', fontWeight:'normal'}}>Cr / chat</span></div>
          </div>

          <div style={{ position: 'absolute', bottom: '20%', right: '5%', background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px', width: '240px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 5, transform: 'rotate(-5deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
                <div style={{ position: 'absolute', right: '15px', top: '15px', fontSize: '32px', opacity: 0.1 }}>✨</div>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>ELI15 Translation</div>
                <div style={{ fontSize: '24px', color: 'var(--text-primary)', fontWeight: 'bold' }}>5 <span style={{fontSize: '12px', color:'var(--emerald)', fontWeight:'normal'}}>Cr / explain</span></div>
          </div>
        </div>
      </div>
    </section>
  );
};
