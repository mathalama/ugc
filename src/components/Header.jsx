import React from 'react';
import { Video, Globe, MessageSquare, Sun, Moon } from 'lucide-react';
import { translations } from '../translations';

export default function Header({ lang, setLang, theme, toggleTheme, onOpenBot, isScrolled }) {
  const t = translations[lang].nav;

  return (
    <header className={`app-header ${isScrolled ? 'scrolled' : 'not-scrolled'}`}>
      <a href="#" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        textDecoration: 'none',
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-display)',
        fontSize: '1.4rem',
        fontWeight: '800'
      }}>
        <Video className="text-gradient-neon" style={{ strokeWidth: 2.5, width: '24px', height: '24px' }} />
        <span>Qaz<span style={{ color: 'var(--secondary)' }}>UGC</span></span>
      </a>

      {/* Nav Menu */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px'
      }} className="nav-links">
        <a href="#tracks" style={navLinkStyle}>{lang === 'ru' ? 'Направления' : 'Бағыттар'}</a>
        <a href="#creators" style={navLinkStyle}>{t.creators}</a>
        <a href="#how-it-works" style={navLinkStyle}>{t.how}</a>
        <a href="#payouts" style={navLinkStyle}>{t.payouts}</a>
        <a href="#faq" style={navLinkStyle}>{t.faq}</a>
      </nav>

      {/* Settings & CTA */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        {/* Language Selector */}
        <div className="lang-switcher">
          <button 
            onClick={() => setLang('ru')}
            className={lang === 'ru' ? 'active' : ''}
          >
            RU
          </button>
          <button 
            onClick={() => setLang('kz')}
            className={lang === 'kz' ? 'active' : ''}
          >
            KZ
          </button>
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="theme-btn"
          title={theme === 'light' ? 'Включить темную тему' : 'Включить светлую тему'}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        <button 
          onClick={onOpenBot}
          className="btn-primary header-cta" 
        >
          <MessageSquare size={15} />
          <span className="cta-text">{t.cta}</span>
        </button>
      </div>

      <style>{`
        .app-header {
          position: sticky;
          top: 16px;
          z-index: 1000;
          margin: 16px auto;
          width: calc(100% - 32px);
          max-width: 1200px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          border-radius: 20px;
          box-sizing: border-box;
          transition: background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1),
                      border-color 0.4s cubic-bezier(0.4, 0, 0.2, 1),
                      box-shadow 0.4s cubic-bezier(0.4, 0, 0.2, 1),
                      padding 0.4s cubic-bezier(0.4, 0, 0.2, 1),
                      backdrop-filter 0.4s cubic-bezier(0.4, 0, 0.2, 1),
                      -webkit-backdrop-filter 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .app-header.scrolled {
          background: var(--bg-card);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-sm);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          padding: 12px 24px;
        }

        .app-header.not-scrolled {
          background: transparent;
          border: 1px solid transparent;
          box-shadow: none;
          backdrop-filter: blur(0px);
          -webkit-backdrop-filter: blur(0px);
          padding: 20px 24px;
        }

        .app-header.scrolled:hover {
          background: var(--bg-card-hover);
          border-color: var(--border-hover);
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          .cta-text {
            display: none !important;
          }
          .app-header.not-scrolled {
            padding: 16px 12px;
          }
          .app-header.scrolled {
            padding: 10px 16px;
          }
        }
      `}</style>
    </header>
  );
}

const navLinkStyle = {
  textDecoration: 'none',
  color: 'var(--text-secondary)',
  fontSize: '0.95rem',
  fontWeight: '500',
  transition: 'var(--transition-smooth)'
};
