import React from 'react';
import { ArrowUpRight, CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react';
import { translations } from '../translations';

export default function Payouts({ lang, onOpenBot }) {
  const t = translations[lang].payouts;

  return (
    <>
      {/* Card 1: Kaspi Gold App Receipt Simulator (Spans 5 columns) */}
      <div className="bento-card col-span-5" style={{
        background: 'var(--bg-card)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative'
      }}>
        {/* Soft red glow behind */}
        <div style={{
          position: 'absolute',
          width: '200px',
          height: '200px',
          background: 'var(--kaspi-glow)',
          filter: 'blur(50px)',
          borderRadius: '50%',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 0
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Push alert banner */}
          <div style={{
            background: 'rgba(120, 120, 120, 0.05)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '10px 14px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <div style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              background: 'var(--kaspi)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontWeight: '800',
              color: 'white',
              fontSize: '0.8rem'
            }}>
              K
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-primary)' }}>Kaspi.kz</span>
                <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>{t.kaspiDate}</span>
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '1px' }}>
                {lang === 'ru' ? 'Поступление: 50 000 ₸ от QazUGC' : 'Қаражат түсті: QazUGC-ден 50 000 ₸'}
              </p>
            </div>
          </div>

          {/* Receipt details */}
          <div style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '16px',
            color: '#111',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              borderBottom: '1px dashed #ddd',
              paddingBottom: '12px',
              marginBottom: '12px'
            }}>
              <div>
                <span style={{ fontSize: '0.6rem', color: '#666', textTransform: 'uppercase', fontWeight: '700' }}>
                  {t.kaspiCardTitle}
                </span>
                <h4 style={{ fontSize: '1.4rem', color: '#111', fontWeight: '800', margin: '1px 0 0 0' }}>
                  {t.kaspiAmount}
                </h4>
              </div>
              <span className="kaspi-badge" style={{ fontSize: '0.6rem', padding: '2px 8px' }}>Kaspi Gold</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.7rem' }}>
              <div style={receiptRowStyle}>
                <span style={{ color: '#666' }}>{lang === 'ru' ? 'Отправитель:' : 'Жіберуші:'}</span>
                <span style={{ fontWeight: '700', color: '#111' }}>QazUGC Platform</span>
              </div>
              <div style={receiptRowStyle}>
                <span style={{ color: '#666' }}>{lang === 'ru' ? 'Комиссия:' : 'Комиссия:'}</span>
                <span style={{ fontWeight: '700', color: 'var(--success)' }}>0 ₸</span>
              </div>
              <div style={receiptRowStyle}>
                <span style={{ color: '#666' }}>{lang === 'ru' ? 'Статус:' : 'Мәртебесі:'}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px', fontWeight: '700', color: '#22c55e' }}>
                  <CheckCircle2 size={10} fill="#22c55e" color="white" />
                  {t.kaspiStatus}
                </span>
              </div>
            </div>

            <button 
              onClick={onOpenBot}
              style={{
                width: '100%',
                background: 'var(--kaspi)',
                color: 'white',
                border: 'none',
                padding: '10px',
                borderRadius: '8px',
                fontFamily: 'var(--font-display)',
                fontWeight: '700',
                fontSize: '0.8rem',
                cursor: 'pointer',
                marginTop: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}
            >
              <CreditCard size={12} />
              <span>{t.withdrawBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Card 2: Benefit list (Spans 7 columns) */}
      <div className="bento-card col-span-7" style={{
        background: 'var(--bg-card)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <h2 className="section-title text-gradient" style={{ fontSize: '1.8rem', marginBottom: '16px' }}>
          {t.title}
        </h2>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          lineHeight: '1.6',
          marginBottom: '20px'
        }}>
          {t.subtitle}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={benefitRowStyle}>
            <div style={benefitIconStyle}>
              <CheckCircle2 size={16} className="text-gradient-neon" />
            </div>
            <div>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '2px' }}>
                {lang === 'ru' ? 'Выплаты день в день' : 'Кешігусіз төлеу'}
              </h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {lang === 'ru' ? 'Выплаты приходят сразу после одобрения ролика. Без ожидания и холда.' : 'Бренд роликті мақұлдаған бойда төлем жасалады. Күту және уақыт созу деген жоқ.'}
              </p>
            </div>
          </div>

          <div style={benefitRowStyle}>
            <div style={benefitIconStyle}>
              <ShieldCheck size={16} className="text-gradient-neon" />
            </div>
            <div>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '2px' }}>
                {lang === 'ru' ? 'Легальный доход (15+ лет)' : 'Ресми табыс (15+ жас)'}
              </h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {lang === 'ru' ? 'Работаем официально. Креаторы от 15 лет могут безопасно получать доход.' : 'Заңды түрде жұмыс істейміз. 15 жастан асқан креаторлар қауіпсіз табыс таба алады.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const receiptRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const benefitRowStyle = {
  display: 'flex',
  gap: '12px',
  alignItems: 'flex-start'
};

const benefitIconStyle = {
  width: '32px',
  height: '32px',
  borderRadius: '10px',
  background: 'rgba(120,120,120,0.04)',
  border: '1px solid var(--border)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexShrink: 0
};
