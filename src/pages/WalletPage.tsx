import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const WalletPage: React.FC = () => {
  const { credits, transactions, addCredits, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  if (!isLoggedIn) {
    navigate('/signin');
    return null;
  }

  const handleBuy = (amount: number, price: string) => {
    if (window.confirm(`Confirm purchase of ${amount} credits for ${price}?`)) {
      addCredits(amount, `Purchased ${amount} Credits`);
      alert('Purchase successful!');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', paddingTop: '100px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%', padding: '20px' }}>
        <h1 style={{ fontSize: '36px', color: 'var(--text-primary)', marginBottom: '32px', fontFamily: "'Space Grotesk', sans-serif" }}>Wallet & Billing</h1>

        {/* Current Balance */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--emerald)', borderRadius: '24px', padding: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '-50px', top: '-50px', width: '200px', height: '200px', background: 'radial-gradient(circle, var(--emerald) 0%, transparent 70%)', opacity: 0.15, borderRadius: '50%' }}></div>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Available Balance</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{ fontSize: '56px', fontWeight: 'bold', color: 'var(--text-primary)', lineHeight: 1 }}>{credits}</span>
              <span style={{ fontSize: '18px', color: 'var(--emerald)', fontWeight: 600 }}>Credits</span>
            </div>
          </div>
          <button onClick={() => {
            document.getElementById('buy-credits-section')?.scrollIntoView({ behavior: 'smooth' });
          }} className="btn-primary" style={{ padding: '16px 32px', borderRadius: '12px', fontSize: '16px' }}>Add Credits</button>
        </div>

        {/* Transaction History */}
        <h3 style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '16px' }}>Transaction History</h3>
        <div className="wallet-scroll" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px', marginBottom: '40px', maxHeight: '350px', overflowY: 'auto' }}>
          <style>
            {`
              .wallet-scroll::-webkit-scrollbar { width: 6px; }
              .wallet-scroll::-webkit-scrollbar-track { background: transparent; }
              .wallet-scroll::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
              .wallet-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.2); }
            `}
          </style>
          {transactions.length === 0 ? (
            <p style={{ color: 'var(--text-dim)', textAlign: 'center', padding: '20px 0' }}>No transactions yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {transactions.map(tx => (
                <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: tx.type === 'add' ? 'rgba(52, 211, 153, 0.1)' : 'rgba(244, 63, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: tx.type === 'add' ? 'var(--emerald)' : 'var(--red)' }}>
                      {tx.type === 'add' ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 5 5 12"></polyline></svg> : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 19 19 12"></polyline></svg>}
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: '16px', marginBottom: '4px' }}>{tx.reason}</div>
                      <div style={{ color: 'var(--text-dim)', fontSize: '12px' }}>{new Date(tx.date).toLocaleString()}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: tx.type === 'add' ? 'var(--emerald)' : 'var(--text-primary)' }}>
                    {tx.type === 'add' ? '+' : '-'}{tx.amount}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Buy Credits Section */}
        <h3 id="buy-credits-section" style={{ fontSize: '20px', color: 'var(--text-primary)', marginBottom: '16px' }}>Buy Credits</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '60px' }}>
          {[
            { credits: 100, price: '₹99', pop: false },
            { credits: 500, price: '₹399', pop: true, tag: 'Most Popular' },
            { credits: 1500, price: '₹999', pop: false, tag: 'Best Value' }
          ].map(pack => (
            <div key={pack.credits} style={{ background: 'var(--bg-card)', border: pack.pop ? '1px solid var(--emerald)' : '1px solid var(--border)', borderRadius: '16px', padding: '24px', textAlign: 'center', position: 'relative', display: 'flex', flexDirection: 'column' }}>
              {pack.tag && <div style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', background: pack.pop ? 'var(--emerald)' : 'var(--bg-secondary)', border: pack.pop ? 'none' : '1px solid var(--border)', color: pack.pop ? '#000' : 'var(--text-primary)', fontSize: '11px', fontWeight: 'bold', padding: '4px 12px', borderRadius: '20px' }}>{pack.tag}</div>}
              
              <div style={{ fontSize: '32px', color: 'var(--text-primary)', fontWeight: 'bold', margin: '20px 0 8px 0' }}>{pack.credits} <span style={{fontSize: '14px', color:'var(--text-dim)', fontWeight:'normal'}}>Cr</span></div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '18px', marginBottom: '24px' }}>{pack.price}</div>
              
              <button onClick={() => handleBuy(pack.credits, pack.price)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: pack.pop ? 'none' : '1px solid var(--border)', background: pack.pop ? 'var(--emerald)' : 'transparent', color: pack.pop ? '#000' : 'var(--text-primary)', fontWeight: 600, cursor: 'pointer', marginTop: 'auto' }}>
                Buy Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
