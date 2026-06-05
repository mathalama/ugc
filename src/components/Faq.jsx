import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { translations } from '../translations';

export default function Faq({ lang }) {
  const t = translations[lang].faq;
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div id="faq" className="bento-card col-span-5" style={{
      background: 'var(--bg-card)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-start'
    }}>
      
      {/* Title */}
      <div style={{ marginBottom: '16px' }}>
        <h2 className="section-title text-gradient" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>
          {t.title}
        </h2>
        <p className="section-subtitle" style={{ fontSize: '0.85rem', margin: '0', textAlign: 'left' }}>
          {lang === 'ru' ? 'Ответы на частые вопросы креаторов.' : 'Креаторлардың жиі қоятын сұрақтарына жауаптар.'}
        </p>
      </div>

      {/* Accordions */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        {t.questions.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              style={{
                borderRadius: '12px',
                border: isOpen ? '1px solid var(--border)' : '1px solid transparent',
                background: 'rgba(120, 120, 120, 0.03)',
                overflow: 'hidden',
                transition: 'var(--transition-smooth)'
              }}
            >
              {/* Question Header */}
              <button 
                onClick={() => toggleFaq(index)}
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: '14px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-sans)',
                  textAlign: 'left',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <HelpCircle size={14} style={{ color: isOpen ? 'var(--secondary)' : 'var(--text-muted)', flexShrink: 0 }} />
                  <span>{faq.q}</span>
                </div>
                <ChevronDown 
                  size={14} 
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'var(--transition-smooth)',
                    color: isOpen ? 'var(--secondary)' : 'var(--text-muted)',
                    flexShrink: 0
                  }} 
                />
              </button>

              {/* Answer Box */}
              <div style={{
                maxHeight: isOpen ? '250px' : '0',
                overflow: 'hidden',
                transition: 'max-height 0.4s cubic-bezier(0, 1, 0, 1)'
              }}>
                <div style={{
                  padding: '0 16px 14px 30px',
                  fontSize: '0.75rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.6',
                  borderTop: '1px solid rgba(255,255,255,0.01)'
                }}>
                  {faq.a}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
