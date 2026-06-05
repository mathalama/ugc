import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Tracks from './components/Tracks';
import VideoGallery from './components/VideoGallery';
import Payouts from './components/Payouts';
import HowItWorks from './components/HowItWorks';
import Faq from './components/Faq';
import TgBotModal from './components/TgBotModal';
import { Heart } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState('ru'); // 'ru' or 'kz'
  const [theme, setTheme] = useState('light'); // default to light (white bg)
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position to update header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Check initial scroll on load
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Sync theme state with body class
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-main)' }}>
      
      {/* Top scroll mask to prevent content from peeking above the sticky header */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '16px',
        background: 'var(--bg-main)',
        zIndex: 999,
        pointerEvents: 'none',
        transition: 'background-color 0.4s ease'
      }} />

      {/* Main content container which slides over the footer */}
      <div className="main-content-wrapper" style={{ 
        position: 'relative', 
        zIndex: 2, 
        background: 'var(--bg-main)',
        display: 'flex',
        flexDirection: 'column',
        flex: 1
      }}>
        {/* Sticky Header with lang & theme togglers */}
        <Header 
          lang={lang} 
          setLang={setLang} 
          theme={theme} 
          toggleTheme={toggleTheme} 
          onOpenBot={() => setIsBotOpen(true)} 
          isScrolled={isScrolled}
        />


        {/* Full-width Hero section on the cream background */}
        <Hero lang={lang} onOpenBot={() => setIsBotOpen(true)} />

        {/* Rounded-top section wrapper containing remaining grid components */}
        <div style={{
          background: 'var(--bg-section)',
          borderRadius: '40px 40px 0 0',
          borderTop: '1px solid var(--border)',
          paddingTop: '32px',
          paddingBottom: '32px',
          boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.02)',
          zIndex: 3,
          position: 'relative'
        }}>
          {/* Bento Grid layout */}
          <main>
            <div className="bento-grid" style={{ paddingTop: 0, paddingBottom: 0 }}>
              {/* Dual Tracks Card [12] - UGC vs Cuts */}
              <Tracks lang={lang} onOpenBot={() => setIsBotOpen(true)} />
              
              {/* Creators Showcase Card [12] */}
              <VideoGallery lang={lang} />
              
              {/* Kaspi receipt Card [5] & Benefits Card [7] */}
              <Payouts lang={lang} onOpenBot={() => setIsBotOpen(true)} />
              
              {/* How it works Card [7] & FAQ Card [5] */}
              <HowItWorks lang={lang} onOpenBot={() => setIsBotOpen(true)} />
              <Faq lang={lang} />
            </div>
          </main>
        </div>
      </div>

      {/* Fixed Reveal Footer */}
      <footer className="reveal-footer" style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1,
        borderTop: '1px solid var(--border)',
        background: 'rgba(120, 120, 120, 0.02)',
        padding: '32px 0',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container" style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '100%'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <a href="#" style={{
              textDecoration: 'none',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              fontWeight: '800'
            }}>
              <span>Qaz<span style={{ color: 'var(--secondary)' }}>UGC</span></span>
            </a>
            <div style={{
              display: 'flex',
              gap: '16px',
              fontSize: '0.8rem'
            }}>
              <a href="#tracks" style={footerLinkStyle}>{lang === 'ru' ? 'Направления' : 'Бағыттар'}</a>
              <a href="#creators" style={footerLinkStyle}>{lang === 'ru' ? 'Креаторы' : 'Креаторлар'}</a>
              <a href="#how-it-works" style={footerLinkStyle}>{lang === 'ru' ? 'Как работать' : 'Жұмыс реті'}</a>
              <a href="#payouts" style={footerLinkStyle}>{lang === 'ru' ? 'Выплаты' : 'Төлемдер'}</a>
              <a href="#faq" style={footerLinkStyle}>{lang === 'ru' ? 'Вопросы' : 'Сұрақтар'}</a>
            </div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            borderTop: '1px solid var(--border)',
            paddingTop: '16px'
          }}>
            <span>© {new Date().getFullYear()} QazUGC Platform. All rights reserved.</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <span>Сделано с</span>
              <Heart size={10} fill="var(--accent)" color="var(--accent)" />
              <span>для молодежи Казахстана</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Simulated TG Bot Chat Modal */}
      {isBotOpen && (
        <TgBotModal lang={lang} onClose={() => setIsBotOpen(false)} />
      )}
    </div>
  );
}

const footerLinkStyle = {
  color: 'var(--text-secondary)',
  textDecoration: 'none',
  transition: 'var(--transition-smooth)'
};
