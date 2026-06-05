import React, { useState } from 'react';
import { Bot, FileText, Camera, Wallet, ArrowRight } from 'lucide-react';
import { translations } from '../translations';

export default function HowItWorks({ lang, onOpenBot }) {
  const t = translations[lang].how;
  const [activeStep, setActiveStep] = useState(0);

  const stepIcons = [
    <Bot size={18} />,
    <FileText size={18} />,
    <Camera size={18} />,
    <Wallet size={18} />
  ];

  return (
    <div id="how-it-works" className="bento-card col-span-7" style={{
      background: 'var(--bg-card)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}>
      
      {/* Title */}
      <div>
        <h2 className="section-title text-gradient" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>
          {t.title}
        </h2>
        <p className="section-subtitle" style={{ fontSize: '0.85rem', margin: '0 0 24px 0', textAlign: 'left' }}>
          {lang === 'ru' ? 'От первой кнопки до реальных денег — всего 4 шага.' : 'Алғашқы батырмадан бастап нақты ақшаға дейінгі 4 қадам.'}
        </p>
      </div>

      {/* Steps List */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}>
        {t.steps.map((step, index) => {
          const isActive = activeStep === index;
          return (
            <div 
              key={index}
              onClick={() => setActiveStep(index)}
              style={{
                display: 'flex',
                gap: '14px',
                padding: '12px 16px',
                borderRadius: '16px',
                background: isActive ? 'rgba(120, 120, 120, 0.05)' : 'transparent',
                border: isActive ? '1px solid var(--border)' : '1px solid transparent',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              {/* Icon */}
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: isActive ? 'var(--secondary-glow)' : 'rgba(120,120,120,0.04)',
                border: '1px solid var(--border)',
                color: isActive ? 'var(--secondary)' : 'var(--text-secondary)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexShrink: 0,
                transition: 'var(--transition-smooth)'
              }}>
                {stepIcons[index]}
              </div>

              <div>
                <h3 style={{
                  fontSize: '0.95rem',
                  fontWeight: '700',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  marginBottom: '2px'
                }}>
                  {index + 1}. {step.title}
                </h3>
                {isActive && (
                  <p style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.5',
                    marginTop: '4px',
                    animation: 'pulse-slow 0.2s ease-out'
                  }}>
                    {step.desc}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Launch CTA */}
      <button 
        onClick={onOpenBot}
        className="btn-primary"
        style={{
          marginTop: '20px',
          width: '100%',
          justifyContent: 'center',
          padding: '10px 20px',
          fontSize: '0.85rem'
        }}
      >
        <span>{lang === 'ru' ? 'Запустить Телеграм-бота' : 'Телеграм-ботты қосу'}</span>
        <ArrowRight size={14} />
      </button>

    </div>
  );
}
