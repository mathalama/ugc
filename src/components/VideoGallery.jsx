import React, { useState } from 'react';
import { Play, X, Heart, MessageCircle, Share2, Music, MapPin, Sparkles } from 'lucide-react';
import { translations } from '../translations';

export default function VideoGallery({ lang }) {
  const t = translations[lang].gallery;
  const [activeVideo, setActiveVideo] = useState(null);
  const [likesCount, setLikesCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);

  const creators = [
    {
      id: 1,
      name: 'Аружан',
      age: 19,
      city: 'Алматы',
      handle: '@aruzhan_ugc',
      payout: '35 000 ₸',
      category: lang === 'ru' ? 'Косметика & Уход' : 'Косметика және Күтім',
      desc: lang === 'ru' ? 'Распаковка и тест новой линейки кремов от косметического бренда' : 'Косметикалық брендтің жаңа кремдерін қораптан шығару және сынау',
      bgImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Диас',
      age: 17,
      city: 'Астана',
      handle: '@dias_tech',
      payout: '45 000 ₸',
      category: lang === 'ru' ? 'Гаджеты & Обзоры' : 'Гаджеттер мен Шолулар',
      desc: lang === 'ru' ? 'Динамичный обзор беспроводных наушников с акцентом на шумоподавление' : 'Шуды басатын сымсыз құлаққаптарға динамикалық шолу',
      bgImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Томирис',
      age: 20,
      city: 'Актобе',
      handle: '@tomiris_style',
      payout: '50 000 ₸',
      category: lang === 'ru' ? 'Одежда & Стиль' : 'Киім және Стиль',
      desc: lang === 'ru' ? 'Трендовая примерка весенней коллекции для локального шоурума' : 'Жергілікті шоурумға арналған көктемгі топтаманы сәнді киіп көру',
      bgImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 4,
      name: 'Мадияр',
      age: 18,
      city: 'Шымкент',
      handle: '@madiyar_food',
      payout: '40 000 ₸',
      category: lang === 'ru' ? 'Еда & Рестораны' : 'Тағамдар мен Мейрамханалар',
      desc: lang === 'ru' ? 'Аппетитный тест-драйв крафтовых бургеров для молодежной бургерной' : 'Жастар бургерханасына арналған крафт бургерлерінің дәмді шолуы',
      bgImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const handleOpenVideo = (creator) => {
    setActiveVideo(creator);
    setLikesCount(Math.floor(Math.random() * 800) + 200);
    setHasLiked(false);
    setFloatingHearts([]);
  };

  const handleLike = () => {
    if (!hasLiked) {
      setLikesCount(prev => prev + 1);
      setHasLiked(true);
    } else {
      setLikesCount(prev => prev - 1);
      setHasLiked(false);
    }

    const id = Date.now();
    setFloatingHearts(prev => [...prev, { id, left: Math.random() * 60 + 20 }]);
    setTimeout(() => {
      setFloatingHearts(prev => prev.filter(h => h.id !== id));
    }, 1000);
  };

  return (
    <div id="creators" className="col-span-12" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '12px' }}>
        <h2 className="section-title text-gradient" style={{ fontSize: '2rem', marginBottom: '8px' }}>
          {t.title}
        </h2>
        <p className="section-subtitle" style={{ fontSize: '0.95rem' }}>
          {t.subtitle}
        </p>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '24px'
      }}>
        {creators.map((creator) => (
          <div 
            key={creator.id} 
            className="bento-card"
            onClick={() => handleOpenVideo(creator)}
            style={{
              cursor: 'pointer',
              height: '380px',
              padding: '0',
              position: 'relative',
              borderRadius: '24px',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              overflow: 'hidden'
            }}
          >
            {/* Background image overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.85)), url(${creator.bgImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              zIndex: 0
            }} />

            {/* Earnings Badge */}
            <div style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'var(--success-glow)',
              backdropFilter: 'blur(10px)',
              border: '1px solid var(--success)',
              padding: '4px 10px',
              borderRadius: '10px',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              color: 'white',
              fontSize: '0.8rem',
              fontWeight: '700'
            }}>
              <span>{creator.payout}</span>
            </div>

            {/* Details */}
            <div style={{
              padding: '20px',
              position: 'relative',
              zIndex: 2,
              color: 'white'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.7rem',
                color: 'var(--secondary)',
                fontWeight: '700',
                textTransform: 'uppercase',
                marginBottom: '4px'
              }}>
                <Sparkles size={10} />
                <span>{creator.category}</span>
              </div>

              <h3 style={{ fontSize: '1.15rem', marginBottom: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {creator.name}, {creator.age}
              </h3>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.7)',
                marginBottom: '12px'
              }}>
                <MapPin size={10} />
                <span>{creator.city}</span>
              </div>

              <div className="btn-secondary" style={{
                width: '100%',
                padding: '8px',
                borderRadius: '8px',
                justifyContent: 'center',
                fontSize: '0.8rem',
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white'
              }}>
                <Play size={12} fill="currentColor" />
                <span>{t.viewVideo}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 3, 12, 0.85)',
          backdropFilter: 'blur(10px)',
          zIndex: 2000,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px'
        }} onClick={() => setActiveVideo(null)}>
          
          <div className="glass" style={{
            width: '100%',
            maxWidth: '350px',
            height: '85vh',
            maxHeight: '620px',
            borderRadius: '28px',
            border: '2px solid rgba(255,255,255,0.15)',
            overflow: 'hidden',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            background: '#000'
          }} onClick={(e) => e.stopPropagation()}>
            
            {/* Close */}
            <button 
              onClick={() => setActiveVideo(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'white',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              <X size={16} />
            </button>

            {/* Video Canvas overlay */}
            <div 
              onDoubleClick={handleLike}
              style={{
                flex: 1,
                position: 'relative',
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), transparent 20%, transparent 80%, rgba(0,0,0,0.9)), url(${activeVideo.bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                cursor: 'pointer'
              }}
            >
              {/* Hearts overlay */}
              {floatingHearts.map(heart => (
                <div 
                  key={heart.id}
                  style={{
                    position: 'absolute',
                    left: `${heart.left}%`,
                    bottom: '20%',
                    transform: 'translate(-50%, 0)',
                    color: 'var(--accent)',
                    pointerEvents: 'none',
                    animation: 'floatHeart 1s forwards',
                    fontSize: '2rem',
                    zIndex: 100
                  }}
                >
                  ❤️
                </div>
              ))}

              {/* Kaspi overlay */}
              <div style={{
                position: 'absolute',
                top: '20px',
                left: '16px',
                right: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'var(--kaspi)',
                padding: '8px 12px',
                borderRadius: '12px',
                color: 'white',
                boxShadow: '0 4px 15px rgba(211, 26, 44, 0.3)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '24px', height: '24px', background: 'white', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#d31a2c', fontWeight: '800', fontSize: '0.75rem' }}>
                    K
                  </div>
                  <div>
                    <div style={{ fontSize: '0.6rem', opacity: 0.85 }}>{translations[lang].payouts.kaspiCardTitle}</div>
                    <div style={{ fontSize: '0.85rem', fontWeight: '800' }}>+{activeVideo.payout}</div>
                  </div>
                </div>
                <div style={{
                  fontSize: '0.65rem',
                  fontWeight: '700',
                  background: 'rgba(255,255,255,0.2)',
                  padding: '2px 8px',
                  borderRadius: '20px'
                }}>
                  {translations[lang].payouts.kaspiStatus}
                </div>
              </div>

              {/* Actions */}
              <div style={{
                position: 'absolute',
                right: '16px',
                bottom: '80px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                alignItems: 'center',
                zIndex: 2
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }} onClick={handleLike}>
                  <div style={{ ...hudIconStyle, color: hasLiked ? 'var(--accent)' : 'white' }}>
                    <Heart size={18} fill={hasLiked ? 'var(--accent)' : 'none'} />
                  </div>
                  <span style={hudLabelStyle}>{likesCount}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={hudIconStyle}><MessageCircle size={18} /></div>
                  <span style={hudLabelStyle}>{Math.floor(likesCount / 4)}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={hudIconStyle}><Share2 size={18} /></div>
                  <span style={hudLabelStyle}>Поделиться</span>
                </div>
              </div>

              {/* User text details */}
              <div style={{
                position: 'absolute',
                bottom: '24px',
                left: '16px',
                right: '76px',
                color: 'white',
                zIndex: 2
              }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '2px' }}>
                  {activeVideo.handle}
                </h4>
                <p style={{ fontSize: '0.75rem', opacity: 0.85, marginBottom: '6px' }}>
                  {activeVideo.desc}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'var(--secondary)' }}>
                  <Music size={10} />
                  <span>Оригинальный звук - {activeVideo.name}</span>
                </div>
              </div>

              {/* Seek Sim */}
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0',
                right: '0',
                height: '3px',
                background: 'rgba(255,255,255,0.2)'
              }}>
                <div style={{
                  height: '100%',
                  width: '60%',
                  background: 'var(--secondary)',
                  animation: 'seekSim 6s linear infinite'
                }} />
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

const hudIconStyle = {
  width: '36px',
  height: '36px',
  borderRadius: '50%',
  background: 'rgba(0, 0, 0, 0.5)',
  border: '1px solid rgba(255,255,255,0.1)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  color: 'white'
};

const hudLabelStyle = {
  fontSize: '0.65rem',
  color: 'white',
  marginTop: '2px',
  fontWeight: '600'
};
