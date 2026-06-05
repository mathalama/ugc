import React, { useState, useEffect, useRef } from 'react';
import { Send, X, ShieldAlert, Award, ArrowLeft, SendHorizontal, MessageSquare, Check, User } from 'lucide-react';
import { translations } from '../translations';

export default function TgBotModal({ lang, onClose }) {
  const t = translations[lang].bot;
  const chatEndRef = useRef(null);

  // States
  const [step, setStep] = useState(0); // 0: Init/Name, 1: City, 2: Socials, 3: Completed
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [userData, setUserData] = useState({
    name: '',
    city: '',
    handle: ''
  });
  const [isTyping, setIsTyping] = useState(false);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Initial welcome message
  useEffect(() => {
    setIsTyping(true);
    const timer = setTimeout(() => {
      setMessages([
        { id: 1, sender: 'bot', text: t.welcome },
        { id: 2, sender: 'bot', text: t.askName }
      ]);
      setIsTyping(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [lang]);

  const handleSendMessage = (textToSend = '') => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // 1. Add User Message
    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Process next steps
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);

      if (step === 0) {
        // Name set
        setUserData(prev => ({ ...prev, name: text }));
        setStep(1);
        setMessages(prev => [
          ...prev,
          { id: Date.now() + 1, sender: 'bot', text: t.askCity }
        ]);
      } else if (step === 1) {
        // City set
        setUserData(prev => ({ ...prev, city: text }));
        setStep(2);
        setMessages(prev => [
          ...prev,
          { id: Date.now() + 1, sender: 'bot', text: t.askSocial }
        ]);
      } else if (step === 2) {
        // Socials set
        setUserData(prev => ({ ...prev, handle: text }));
        setStep(3);
        setMessages(prev => [
          ...prev,
          { id: Date.now() + 1, sender: 'bot', text: t.success }
        ]);
      }
    }, 1000);
  };

  const handleQuickReply = (cityName) => {
    handleSendMessage(cityName);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(5, 3, 12, 0.85)',
      backdropFilter: 'blur(10px)',
      zIndex: 3000,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '16px'
    }} onClick={onClose}>
      
      <div className="glass" style={{
        width: '100%',
        maxWidth: '460px',
        height: '90vh',
        maxHeight: '620px',
        borderRadius: '24px',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        background: '#181528',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)'
      }} onClick={(e) => e.stopPropagation()}>
        
        {/* Telegram Header */}
        <div style={{
          background: '#1d1933',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          padding: '14px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontWeight: '800',
              color: 'white',
              fontSize: '1rem',
              boxShadow: '0 0 10px var(--secondary-glow)'
            }}>
              Q
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontWeight: '700', fontSize: '0.95rem', color: '#fff' }}>QazUGC Official Bot</span>
                <span style={{
                  background: 'var(--secondary)',
                  color: 'black',
                  fontSize: '0.6rem',
                  fontWeight: '800',
                  padding: '1px 5px',
                  borderRadius: '4px'
                }}>✓</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', fontWeight: '500' }}>bot</span>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: 'none',
              color: 'white',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Chat Message Stream */}
        <div style={{
          flex: 1,
          padding: '20px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          background: '#120f21'
        }}>
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              style={{
                alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end',
                maxWidth: '85%'
              }}
            >
              <div style={{
                background: msg.sender === 'bot' ? 'rgba(255, 255, 255, 0.06)' : 'var(--primary)',
                border: msg.sender === 'bot' ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                color: 'white',
                padding: '12px 16px',
                borderRadius: msg.sender === 'bot' ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
                fontSize: '0.85rem',
                lineHeight: '1.5',
                boxShadow: msg.sender === 'user' ? '0 4px 12px var(--primary-glow)' : 'none'
              }}>
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '4px', background: 'rgba(255,255,255,0.06)', padding: '10px 16px', borderRadius: '4px 16px 16px 16px' }}>
              <div className="dot" style={{ ...typingDotStyle, animationDelay: '0s' }} />
              <div className="dot" style={{ ...typingDotStyle, animationDelay: '0.2s' }} />
              <div className="dot" style={{ ...typingDotStyle, animationDelay: '0.4s' }} />
            </div>
          )}

          {/* Final Profile Card (Rendered when onboarding completed) */}
          {step === 3 && !isTyping && (
            <div className="glass" style={{
              background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.08) 0%, rgba(180, 100, 250, 0.08) 100%)',
              border: '1px solid var(--secondary)',
              borderRadius: '16px',
              padding: '18px',
              marginTop: '10px',
              alignSelf: 'stretch',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              boxShadow: '0 8px 20px var(--secondary-glow)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--secondary-glow)', color: 'var(--secondary)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <User size={16} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: '#fff', fontWeight: '700' }}>{userData.name}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{userData.city} • {userData.handle}</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.walletBalance}:</span>
                <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--success)' }}>2 000 ₸</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                <Check size={12} className="text-gradient-neon" />
                <span>Бот отправил вам первое задание. Проверьте ваш Telegram.</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick replies for Step 1 (Select City) */}
        {step === 1 && !isTyping && (
          <div style={{
            padding: '10px 20px',
            background: '#120f21',
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            borderTop: '1px solid rgba(255, 255, 255, 0.03)'
          }}>
            {['Алматы', 'Астана', 'Шымкент', 'Актобе'].map(city => (
              <button 
                key={city}
                onClick={() => handleQuickReply(city)}
                style={{
                  background: 'rgba(0, 242, 254, 0.1)',
                  border: '1px solid var(--secondary)',
                  color: 'var(--secondary)',
                  padding: '6px 12px',
                  borderRadius: '10px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--secondary-glow)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0, 242, 254, 0.1)'}
              >
                {city}
              </button>
            ))}
          </div>
        )}

        {/* Chat input block */}
        <div style={{
          background: '#1d1933',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          padding: '12px 16px'
        }}>
          {step < 3 ? (
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              style={{
                display: 'flex',
                gap: '8px',
                alignItems: 'center'
              }}
            >
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t.inputPlaceholder}
                disabled={isTyping}
                style={{
                  flex: 1,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '12px',
                  padding: '10px 14px',
                  color: 'white',
                  fontSize: '0.85rem',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)',
                  transition: 'var(--transition-smooth)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
              <button 
                type="submit"
                disabled={isTyping || !inputValue.trim()}
                style={{
                  background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)',
                  border: 'none',
                  borderRadius: '12px',
                  width: '38px',
                  height: '38px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'black',
                  cursor: 'pointer',
                  opacity: (!inputValue.trim() || isTyping) ? 0.6 : 1,
                  transition: 'var(--transition-smooth)'
                }}
              >
                <SendHorizontal size={16} />
              </button>
            </form>
          ) : (
            <button 
              onClick={onClose}
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '12px',
                borderRadius: '12px'
              }}
            >
              {lang === 'ru' ? 'Закрыть и открыть Telegram' : 'Жабу және Telegram-ды ашу'}
            </button>
          )}
        </div>
      </div>

      <style>{`
        .dot {
          width: 6px;
          height: 6px;
          background: var(--text-secondary);
          border-radius: 50%;
          display: inline-block;
          animation: blink 1.4s infinite both;
        }
        @keyframes blink {
          0% { opacity: .2; }
          20% { opacity: 1; }
          100% { opacity: .2; }
        }
      `}</style>
    </div>
  );
}

const typingDotStyle = {
  width: '6px',
  height: '6px',
  background: 'var(--text-secondary)',
  borderRadius: '50%',
  display: 'inline-block',
  animation: 'blink 1.4s infinite both'
};
