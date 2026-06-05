import React, { useState } from 'react';
import { MessageSquare, Sparkles, Star, TrendingUp, Users, Wallet, CheckCircle, ArrowRight } from 'lucide-react';
import { translations } from '../translations';

export default function Hero({ lang, onOpenBot }) {
  const t = translations[lang].hero;
  const [activeTrack, setActiveTrack] = useState('ugc'); // 'ugc' or 'cuts'

  const toggleTrack = () => {
    setActiveTrack(prev => prev === 'ugc' ? 'cuts' : 'ugc');
  };

  // Dynamic content based on toggle
  const subtitleText = activeTrack === 'ugc'
    ? (lang === 'ru' 
        ? "Снимай простые обзоры косметики, распаковки товаров или примерки одежды на обычный телефон. Бренды платят за твою искренность и живое участие."
        : "Телефонға өнім шолуларын, қорап ашуларды немесе киім киіп көруді түсір. Қазақстандық брендтер сенің шынайылығың үшін төлейді.")
    : (lang === 'ru'
        ? "Получай готовые подкасты, шоу или фильмы. Нарезай лучшие моменты в короткие ролики и зарабатывай на просмотрах в TikTok, Shorts и Reels."
        : "Дайын подкасттарды, шоуларды немесе фильмдерді ал. Ең қызықты сәттерін қысқа видеоларға кесіп, TikTok пен Reels-тегі қаралым үшін табыс тап.");

  const campaignTitle1 = activeTrack === 'ugc' 
    ? (lang === 'ru' ? "Обзор сыворотки" : "Сарысу шолуы") 
    : (lang === 'ru' ? "Нарезка подкаста #12" : "Подкаст кесіндісі #12");
  
  const campaignTitle2 = activeTrack === 'ugc'
    ? (lang === 'ru' ? "Распаковка боксов" : "Қорап ашу сәті")
    : (lang === 'ru' ? "Вирусный Reels" : "Вирустық Reels");

  const campaignPayout1 = activeTrack === 'ugc' ? "35 000 ₸" : "25 000 ₸";
  const campaignPayout2 = activeTrack === 'ugc' ? "50 000 ₸" : "40 000 ₸";

  return (
    <>
      {/* Hero Section Container (1-to-1 contentrewards style) */}
      <div className="hero-section" style={{
        minHeight: 'calc(100vh - 120px)',
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '40px',
        alignItems: 'center'
      }}>
        
        {/* Left marketing content */}
        <div style={{ zIndex: 2 }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(255, 100, 20, 0.08)',
            border: '1px solid rgba(255, 100, 20, 0.15)',
            padding: '6px 14px',
            borderRadius: '50px',
            fontSize: '0.8rem',
            color: 'var(--primary)',
            fontWeight: '600',
            marginBottom: '20px',
            fontFamily: 'var(--font-display)'
          }}>
            <Sparkles size={12} fill="var(--primary)" color="var(--primary)" />
            <span>#1 UGC Platform in Kazakhstan</span>
          </div>

          {/* Heading with Inline Interactive Toggle */}
          <h1 className="text-gradient" style={{
            fontSize: '2.8rem',
            lineHeight: '1.25',
            marginBottom: '20px',
            fontWeight: '800',
            fontFamily: 'var(--font-display)'
          }}>
            {lang === 'ru' ? (
              <>
                Зарабатывай на видео как 
                <span className="inline-toggle" onClick={toggleTrack} style={toggleContainerStyle}>
                  <span style={{
                    ...toggleSliderStyle,
                    left: activeTrack === 'ugc' ? '3px' : 'calc(100% - 63px)'
                  }} />
                  <span style={{ ...toggleTextStyle, color: activeTrack === 'ugc' ? 'white' : 'var(--text-secondary)' }}>UGC</span>
                  <span style={{ ...toggleTextStyle, color: activeTrack === 'cuts' ? 'white' : 'var(--text-secondary)' }}>{lang === 'ru' ? 'Нарезки' : 'Кесу'}</span>
                </span>
                креатор
              </>
            ) : (
              <>
                Видео түсіріп, 
                <span className="inline-toggle" onClick={toggleTrack} style={toggleContainerStyle}>
                  <span style={{
                    ...toggleSliderStyle,
                    left: activeTrack === 'ugc' ? '3px' : 'calc(100% - 63px)'
                  }} />
                  <span style={{ ...toggleTextStyle, color: activeTrack === 'ugc' ? 'white' : 'var(--text-secondary)' }}>UGC</span>
                  <span style={{ ...toggleTextStyle, color: activeTrack === 'cuts' ? 'white' : 'var(--text-secondary)' }}>Нарезка</span>
                </span>
                креатор ретінде табыс тап
              </>
            )}
          </h1>

          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            marginBottom: '32px',
            lineHeight: '1.6',
            maxWidth: '540px'
          }}>
            {subtitleText}
          </p>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '24px' }}>
            <button 
              onClick={onOpenBot}
              className="btn-primary" 
              style={{
                fontSize: '0.95rem',
                padding: '14px 28px',
                borderRadius: '14px',
                justifyContent: 'center',
                boxShadow: '0 4px 20px var(--primary-glow)'
              }}
            >
              <MessageSquare size={16} />
              <span>{t.cta}</span>
            </button>
            
            <a 
              href="#tracks" 
              className="btn-secondary"
              style={{
                fontSize: '0.95rem',
                padding: '14px 24px',
                borderRadius: '14px'
              }}
            >
              <span>{lang === 'ru' ? 'Посмотреть направления' : 'Бағыттарды көру'}</span>
              <ArrowRight size={14} />
            </a>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem',
            color: 'var(--text-muted)'
          }}>
            <Star size={12} fill="var(--primary)" color="var(--primary)" />
            <span>{lang === 'ru' ? 'Начни сегодня без вложений • От 15 лет' : 'Бүгін инвестициясыз баста • 15 жастан бастап'}</span>
          </div>
        </div>

        {/* Right side: 3D Layered Mockups */}
        <div className="hero-phone-mockup" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          height: '400px',
          width: '100%',
          perspective: '1000px'
        }}>
          
          {/* Card 1: New Creators List (Left layer) */}
          <div className="float-card-1" style={{
            ...cardBaseStyle,
            left: '0px',
            top: '80px',
            zIndex: 10,
            transform: 'rotate(-4deg)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
              <Users size={14} style={{ color: 'var(--primary)' }} />
              <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase' }}>
                {lang === 'ru' ? 'Креаторы онлайн' : 'Креаторлар онлайн'}
              </span>
            </div>
            
            {/* Connections simulation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={creatorRowStyle}>
                <div style={{ ...avatarStyle, background: '#ff7a00' }}>А</div>
                <div style={{ flex: 1 }}>
                  <div style={creatorNameStyle}>Аружан, 19</div>
                  <div style={creatorCityStyle}>Алматы</div>
                </div>
                <div style={creatorStatusStyle} />
              </div>
              <div style={creatorRowStyle}>
                <div style={{ ...avatarStyle, background: '#00d2fe' }}>Д</div>
                <div style={{ flex: 1 }}>
                  <div style={creatorNameStyle}>Диас, 17</div>
                  <div style={creatorCityStyle}>Астана</div>
                </div>
                <div style={creatorStatusStyle} />
              </div>
              <div style={creatorRowStyle}>
                <div style={{ ...avatarStyle, background: '#ec008c' }}>Т</div>
                <div style={{ flex: 1 }}>
                  <div style={creatorNameStyle}>Томирис, 20</div>
                  <div style={creatorCityStyle}>Актобе</div>
                </div>
                <div style={creatorStatusStyle} />
              </div>
            </div>
          </div>

          {/* Card 2: Active Campaigns (Center layer) */}
          <div className="float-card-2" style={{
            ...cardBaseStyle,
            left: '100px',
            top: '20px',
            zIndex: 12,
            transform: 'rotate(6deg)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.12)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
              <TrendingUp size={14} style={{ color: 'var(--secondary)' }} />
              <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase' }}>
                {lang === 'ru' ? 'Брифы и выплаты' : 'Тапсырмалар мен төлем'}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={campaignRowStyle}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '700', fontSize: '0.75rem', color: 'var(--text-primary)' }}>{campaignTitle1}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{activeTrack === 'ugc' ? 'L\'Oreal Kazakhstan' : 'Kaspi Podcast'}</div>
                </div>
                <span style={payoutBadgeStyle}>{campaignPayout1}</span>
              </div>

              <div style={campaignRowStyle}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '700', fontSize: '0.75rem', color: 'var(--text-primary)' }}>{campaignTitle2}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{activeTrack === 'ugc' ? 'Sulpak' : 'Aitu Show'}</div>
                </div>
                <span style={payoutBadgeStyle}>{campaignPayout2}</span>
              </div>
            </div>
          </div>

          {/* Card 3: Trust & Earnings Overview (Right layer) */}
          <div className="float-card-3" style={{
            ...cardBaseStyle,
            left: '210px',
            top: '120px',
            zIndex: 11,
            transform: 'rotate(-2deg)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
              <Wallet size={14} style={{ color: 'var(--success)' }} />
              <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase' }}>
                {lang === 'ru' ? 'Кошелек' : 'Әмиян'}
              </span>
            </div>

            <div style={{ textAlign: 'center', padding: '6px 0' }}>
              <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
                {lang === 'ru' ? 'Доступно к выводу' : 'Шығаруға дайын'}
              </span>
              <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-primary)', margin: '2px 0 8px 0' }}>
                {activeTrack === 'ugc' ? '85 000 ₸' : '110 000 ₸'}
              </h2>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                background: 'var(--success-glow)',
                color: 'var(--success)',
                padding: '3px 8px',
                borderRadius: '20px',
                fontSize: '0.6rem',
                fontWeight: '700'
              }}>
                <CheckCircle size={10} />
                <span>{lang === 'ru' ? 'Безопасная сделка' : 'Қауіпсіз төлем'}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 991px) {
          .hero-section {
            grid-template-columns: 1fr !important;
            text-align: center;
            padding: 32px 24px !important;
          }
          .hero-section div[style*="alignItems: flex-start"],
          .hero-section div[style*="alignItems: center"] {
            align-items: center !important;
            justify-content: center !important;
          }
          .hero-section h1 {
            font-size: 2.2rem !important;
          }
          .hero-phone-mockup {
            display: none !important; /* Hide mockup stack on tablets/mobile */
          }
        }
      `}</style>
    </>
  );
}

// Inline styles for modular toggler in title
const toggleContainerStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  background: 'rgba(255, 100, 20, 0.05)',
  border: '1px solid rgba(255, 100, 20, 0.12)',
  borderRadius: '50px',
  padding: '3px',
  cursor: 'pointer',
  verticalAlign: 'middle',
  margin: '0 10px',
  position: 'relative',
  userSelect: 'none',
  height: '38px',
  width: '124px',
  boxSizing: 'border-box'
};

const toggleSliderStyle = {
  position: 'absolute',
  top: '3px',
  bottom: '3px',
  width: '58px',
  background: 'linear-gradient(135deg, var(--primary) 0%, hsl(14, 100%, 45%) 100%)',
  borderRadius: '50px',
  boxShadow: '0 2px 8px var(--primary-glow)',
  transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  zIndex: 1
};

const toggleTextStyle = {
  position: 'relative',
  zIndex: 2,
  flex: 1,
  textAlign: 'center',
  fontSize: '0.7rem',
  fontWeight: '700',
  transition: 'color 0.3s ease',
  fontFamily: 'var(--font-display)'
};

// 3D floating cards base styling
const cardBaseStyle = {
  position: 'absolute',
  background: '#ffffff',
  border: '1px solid var(--border)',
  borderRadius: '20px',
  padding: '16px',
  width: '180px',
  boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  color: '#0f172a',
  pointerEvents: 'auto',
  backfaceVisibility: 'hidden'
};

const creatorRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px'
};

const avatarStyle = {
  width: '28px',
  height: '28px',
  borderRadius: '50%',
  color: 'white',
  fontWeight: '800',
  fontSize: '0.7rem',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  boxShadow: 'var(--shadow-sm)'
};

const creatorNameStyle = {
  fontWeight: '700',
  fontSize: '0.7rem',
  color: '#111',
  lineHeight: '1.2'
};

const creatorCityStyle = {
  fontSize: '0.6rem',
  color: '#666'
};

const creatorStatusStyle = {
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  background: '#22c55e',
  boxShadow: '0 0 6px #22c55e'
};

const campaignRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  background: 'rgba(120, 120, 120, 0.03)',
  border: '1px solid var(--border)',
  padding: '6px 10px',
  borderRadius: '10px'
};

const payoutBadgeStyle = {
  fontSize: '0.65rem',
  fontWeight: '700',
  color: 'var(--success)',
  background: 'var(--success-glow)',
  padding: '2px 6px',
  borderRadius: '6px'
};
