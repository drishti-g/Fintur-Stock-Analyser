import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

interface Chat {
  id: string;
  name: string;
  timestamp: number;
  messages: Message[];
}

export const FinancialAdvisorPage: React.FC = () => {
  const { isLoggedIn, hasProfile, deductCredits } = useAuth();
  const navigate = useNavigate();

  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Chat[]>(() => {
    const saved = localStorage.getItem('advisor_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('advisor_history', JSON.stringify(history));
  }, [history]);

  const [userToggledSidebar, setUserToggledSidebar] = useState(() => localStorage.getItem('advisor_sidebar_pref') !== null);
  const [showSidebar, setShowSidebar] = useState(() => {
    const pref = localStorage.getItem('advisor_sidebar_pref');
    if (pref !== null) return pref === 'true';
    const initHistoryResp = localStorage.getItem('advisor_history');
    const initHistory = initHistoryResp ? JSON.parse(initHistoryResp) : [];
    return initHistory.length > 0;
  });

  useEffect(() => {
    if (!userToggledSidebar && history.length > 0) {
      setShowSidebar(true);
    }
  }, [history.length, userToggledSidebar]);

  const handleToggleSidebar = () => {
    setShowSidebar(prev => {
      const next = !prev;
      localStorage.setItem('advisor_sidebar_pref', String(next));
      setUserToggledSidebar(true);
      return next;
    });
  };

  const [creditToast, setCreditToast] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChat = history.find(c => c.id === activeChatId);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages without scrolling the whole window
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [activeChat?.messages]);

  const showToast = (cost: number) => {
    setCreditToast(`-${cost} Credits Used`);
    setTimeout(() => setCreditToast(null), 3000);
  }

  const handleSend = () => {
    if (!isLoggedIn) {
      navigate('/signin');
      return;
    }
    if (!hasProfile) {
      navigate('/build-profile');
      return;
    }
    if (!input.trim()) return;

    if (activeChatId === null) {
      // New Conversation
      const cost = 5;
      if (deductCredits(cost, `New AI Consultation`)) {
        showToast(cost);
        
        const newId = Math.random().toString(36).substr(2, 9);
        const newMsg: Message = { id: Math.random().toString(), sender: 'user', text: input };
        const newChat: Chat = {
          id: newId,
          name: input.slice(0, 20) + (input.length > 20 ? '...' : ''),
          timestamp: Date.now(),
          messages: [newMsg]
        };
        
        setHistory(prev => [newChat, ...prev]);
        setActiveChatId(newId);
        setInput('');

        // Fake bot reply
        setTimeout(() => {
          setHistory(prev => prev.map(c => {
            if (c.id === newId) {
              return { ...c, messages: [...c.messages, { id: Math.random().toString(), sender: 'bot', text: 'I am analyzing your query based on your personalized wealth creation profile. This suggests we should consider diversifying...' }] };
            }
            return c;
          }));
        }, 1500);

      } else {
        alert("Not enough credits to start a new consultation!");
      }
    } else {
      // Existing Conversation (free to continue)
      const newMsg: Message = { id: Math.random().toString(), sender: 'user', text: input };
      setHistory(prev => prev.map(c => {
        if (c.id === activeChatId) {
          return { ...c, messages: [...c.messages, newMsg] };
        }
        return c;
      }));
      setInput('');

      // Fake bot reply
      setTimeout(() => {
        setHistory(prev => prev.map(c => {
          if (c.id === activeChatId) {
            return { ...c, messages: [...c.messages, { id: Math.random().toString(), sender: 'bot', text: 'Noted. Reviewing current market dynamics.' }] };
          }
          return c;
        }));
      }, 1000);
    }
  };

  const sortedHistory = [...history].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div style={{ height: '100vh', background: 'var(--bg-primary)', display: 'flex', paddingTop: '80px', overflow: 'hidden', boxSizing: 'border-box' }}>
      
      {/* Credit Usage Toast */}
      {creditToast && (
        <div style={{ position: 'fixed', bottom: '100px', left: '50%', transform: 'translateX(-50%)', background: 'var(--bg-card)', border: '1px solid var(--border)', padding: '12px 24px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 100, boxShadow: '0 10px 40px rgba(0,0,0,0.1)', animation: 'floatUp 2.5s ease-out forwards', pointerEvents: 'none' }}>
          <div style={{ width: '16px', height: '16px', background: 'var(--amber)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>
            <span style={{ fontSize: '10px', fontWeight: 'bold' }}>-</span>
          </div>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '14px' }}>{creditToast}</span>
        </div>
      )}

      {/* SIDEBAR history */}
      {history.length > 0 && (
        <aside style={{ width: showSidebar ? '280px' : '0px', borderRight: showSidebar ? '1px solid var(--border)' : 'none', background: 'var(--bg-secondary)', padding: showSidebar ? '30px 20px' : '0', display: 'flex', flexDirection: 'column', transition: 'all 0.3s', overflow: 'hidden', whiteSpace: 'nowrap' }}>
          <button 
            onClick={() => setActiveChatId(null)}
            style={{ width: '100%', padding: '12px 16px', background: activeChatId === null ? 'var(--emerald)' : 'var(--bg-card)', color: activeChatId === null ? '#000' : 'var(--text-primary)', border: `1px solid ${activeChatId === null ? 'var(--emerald)' : 'var(--border)'}`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', marginBottom: '32px' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            New Conversation
          </button>

          <h3 style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px', fontWeight: 600 }}>History</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, overflowY: 'auto' }}>
            {sortedHistory.map(chat => (
              <button 
                key={chat.id}
                onClick={() => setActiveChatId(chat.id)}
                style={{ textAlign: 'left', padding: '12px 16px', borderRadius: '12px', border: '1px solid', borderColor: activeChatId === chat.id ? 'var(--emerald)' : 'transparent', background: activeChatId === chat.id ? 'var(--bg-card)' : 'transparent', color: activeChatId === chat.id ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: activeChatId === chat.id ? 600 : 500, cursor: 'pointer', transition: 'all 0.2s' }}
              >
                {chat.name}
              </button>
            ))}
          </div>
        </aside>
      )}

      {/* Main Chat Window */}
      <main style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column' }}>
        
        {/* Toggle Sidebar Button */}
        {history.length > 0 && (
          <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10, display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={handleToggleSidebar} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </button>
          </div>
        )}

        {/* MESSAGES AREA */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', overflow: 'hidden', padding: '20px 0' }}>
          {activeChatId === null ? (
            <div style={{ width: '100%', maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ width: '80px', height: '80px', background: 'radial-gradient(circle, var(--emerald) 0%, transparent 70%)', opacity: 0.2, filter: 'blur(20px)', position: 'absolute' }}></div>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '24px', opacity: 0.8 }}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              
              <h1 style={{ fontSize: '32px', color: 'var(--text-primary)', marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>AI Financial Advisor</h1>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', textAlign: 'center', lineHeight: '1.6' }}>
                Start a new consultation. The AI will personalize its advice based on your current age, occupation, and financial goals.
              </p>
            </div>
          ) : (
            <div ref={chatContainerRef} className="custom-chat-scroll" style={{ width: '100%', maxWidth: '800px', padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' }}>
              <style>
                {`
                  .custom-chat-scroll::-webkit-scrollbar { width: 6px; }
                  .custom-chat-scroll::-webkit-scrollbar-track { background: transparent; }
                  .custom-chat-scroll::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
                  .custom-chat-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.2); }
                `}
              </style>
              {/* Profile Context Banner */}
              <div style={{ display: 'inline-flex', padding: '12px 24px', background: 'rgba(52, 211, 153, 0.05)', borderRadius: '16px', border: '1px solid rgba(52, 211, 153, 0.2)', alignItems: 'center', gap: '12px', alignSelf: 'center', marginBottom: '20px', marginTop: '20px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--emerald)', borderRadius: '50%' }}></div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Context loaded: <strong>Growth / Moderate Risk Focus</strong></span>
              </div>

              {activeChat?.messages.map((m) => (
                <div key={m.id} style={{ display: 'flex', flexDirection: 'column', alignItems: m.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{ 
                    background: m.sender === 'user' ? 'var(--emerald-deep)' : 'var(--bg-card)', 
                    color: m.sender === 'user' ? '#fff' : 'var(--text-primary)', 
                    padding: '16px 20px', 
                    borderRadius: m.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px', 
                    maxWidth: '85%', 
                    lineHeight: '1.6', 
                    border: m.sender === 'bot' ? '1px solid var(--border)' : 'none',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                    fontSize: '15px'
                  }}>
                    {m.text}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '6px', [m.sender === 'user' ? 'marginRight' : 'marginLeft']: '8px' }}>Just now</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* INPUT AREA */}
        <div style={{ padding: '20px', background: 'var(--bg-primary)', borderTop: '1px solid var(--border)', position: 'relative' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
            
            {!hasProfile && isLoggedIn && (
              <div style={{ position: 'absolute', top: '-60px', left: 0, right: 0, textAlign: 'center', padding: '10px', background: 'var(--red-dim)', color: '#fff', borderRadius: '12px', fontSize: '14px', zIndex: 10 }}>
                Please build your profile first to use the Advisor. <button onClick={() => navigate('/build-profile')} style={{ background: 'transparent', border: 'none', color: '#fff', textDecoration: 'underline', cursor: 'pointer', fontWeight: 'bold' }}>Go to Profile</button>
              </div>
            )}
            {!isLoggedIn && (
              <div style={{ position: 'absolute', top: '-60px', left: 0, right: 0, textAlign: 'center', padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '14px', zIndex: 10 }}>
                Please <button onClick={() => navigate('/signin')} style={{ background: 'transparent', border: 'none', color: 'var(--emerald)', textDecoration: 'underline', cursor: 'pointer', fontWeight: 'bold' }}>sign in</button> to unlock the Advisor.
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px' }}>
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder={isLoggedIn ? (hasProfile ? "Ask about your wealth strategy..." : "Profile required...") : "Sign in required..."}
                disabled={!isLoggedIn || !hasProfile}
                style={{ flex: 1, padding: '18px 24px', borderRadius: '24px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)', fontSize: '16px', outline: 'none' }}
              />
              <button 
                onClick={handleSend}
                disabled={!isLoggedIn || !hasProfile || !input.trim()}
                style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--emerald)', color: '#000', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: (!isLoggedIn || !hasProfile || !input.trim()) ? 'not-allowed' : 'pointer', opacity: (!isLoggedIn || !hasProfile || !input.trim()) ? 0.5 : 1, transition: 'all 0.2s', padding: 0 }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </div>
            
            <div style={{ textAlign: 'center', color: 'var(--text-dim)', fontSize: '12px', marginTop: '12px' }}>
              AI Advisor can make mistakes. Always verify independently.
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};
