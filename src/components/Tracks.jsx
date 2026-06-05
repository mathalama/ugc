import React from 'react';
import { Camera, Video, CheckCircle, UserCheck, ShieldAlert, Award, Play } from 'lucide-react';
import { translations } from '../translations';

export default function Tracks({ lang, onOpenBot }) {
  const t = translations[lang].tracks;

  return (
    <div id="tracks" className="col-span-12" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title block */}
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <h2 className="section-title text-gradient-neon" style={{ fontSize: '2.2rem', marginBottom: '8px' }}>
          {t.title}
        </h2>
        <p className="section-subtitle" style={{ fontSize: '0.95rem' }}>
          {t.subtitle}
        </p>
      </div>

      {/* Grid of the 2 tracks */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px'
      }}>
        
        {/* Track 1: UGC */}
        <div className="bento-card" style={{
          border: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '380px'
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              background: 'rgba(180, 100, 250, 0.1)',
              border: '1px solid rgba(180, 100, 250, 0.2)',
              color: 'var(--primary)',
              fontSize: '0.75rem',
              padding: '4px 12px',
              borderRadius: '20px',
              fontWeight: '700',
              marginBottom: '16px'
            }}>
              {t.ugcBadge}
            </div>

            <h3 style={{
              fontSize: '1.4rem',
              color: 'var(--text-primary)',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Camera size={20} className="text-gradient-neon" />
              <span>{t.ugcTitle}</span>
            </h3>

            <p style={{
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.6',
              marginBottom: '24px'
            }}>
              {t.ugcDesc}
            </p>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              marginBottom: '24px'
            }}>
              <li style={listItemStyle}>
                <CheckCircle size={14} style={{ color: 'var(--success)' }} />
                <span>{lang === 'ru' ? 'Нужен только телефон' : 'Тек телефон қажет'}</span>
              </li>
              <li style={listItemStyle}>
                <CheckCircle size={14} style={{ color: 'var(--success)' }} />
                <span>{lang === 'ru' ? 'Лицо или голос в кадре' : 'Кадрда бейнеңіз не дауысыңыз болады'}</span>
              </li>
              <li style={listItemStyle}>
                <CheckCircle size={14} style={{ color: 'var(--success)' }} />
                <span>{lang === 'ru' ? 'Возраст: от 15 лет и старше' : 'Жасы: 15 және одан жоғары'}</span>
              </li>
              <li style={listItemStyle}>
                <CheckCircle size={14} style={{ color: 'var(--success)' }} />
                <span>{lang === 'ru' ? 'Оплата: за каждое видео (от 5 000 ₸)' : 'Төлем: әр видео үшін (5 000 ₸ бастап)'}</span>
              </li>
            </ul>
          </div>

          <button onClick={onOpenBot} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            <span>{lang === 'ru' ? 'Выбрать UGC направление' : 'UGC бағытын таңдау'}</span>
          </button>
        </div>

        {/* Track 2: Slices/Cuts */}
        <div className="bento-card" style={{
          border: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '380px'
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              background: 'rgba(0, 242, 254, 0.1)',
              border: '1px solid rgba(0, 242, 254, 0.2)',
              color: 'var(--secondary)',
              fontSize: '0.75rem',
              padding: '4px 12px',
              borderRadius: '20px',
              fontWeight: '700',
              marginBottom: '16px'
            }}>
              {t.cutsBadge}
            </div>

            <h3 style={{
              fontSize: '1.4rem',
              color: 'var(--text-primary)',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Video size={20} className="text-gradient-neon" />
              <span>{t.cutsTitle}</span>
            </h3>

            <p style={{
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.6',
              marginBottom: '24px'
            }}>
              {t.cutsDesc}
            </p>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              marginBottom: '24px'
            }}>
              <li style={listItemStyle}>
                <CheckCircle size={14} style={{ color: 'var(--secondary)' }} />
                <span>{lang === 'ru' ? 'Подойдет телефон или ноутбук' : 'Телефон немесе ноутбук жарайды'}</span>
              </li>
              <li style={listItemStyle}>
                <CheckCircle size={14} style={{ color: 'var(--secondary)' }} />
                <span>{lang === 'ru' ? 'Лицо показывать НЕ нужно' : 'Бейнеңізді көрсету қажет ЕМЕС'}</span>
              </li>
              <li style={listItemStyle}>
                <CheckCircle size={14} style={{ color: 'var(--secondary)' }} />
                <span>{lang === 'ru' ? 'Возраст: от 15 лет и старше' : 'Жасы: 15 және одан жоғары'}</span>
              </li>
              <li style={listItemStyle}>
                <CheckCircle size={14} style={{ color: 'var(--secondary)' }} />
                <span>{lang === 'ru' ? 'Оплата: от 20 000 ₸ в неделю за охваты' : 'Төлем: қаралым үшін аптасына 20 000 ₸ бастап'}</span>
              </li>
            </ul>
          </div>

          <button onClick={onOpenBot} className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
            <span>{lang === 'ru' ? 'Выбрать Нарезки' : 'Нарезка бағытын таңдау'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}

const listItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: '0.85rem',
  color: 'var(--text-secondary)'
};
