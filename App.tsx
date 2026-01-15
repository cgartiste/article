
import React, { useState } from 'react';
import { translations } from './translations';
import { Language } from './types';

const ArticleComponent: React.FC<{ lang: Language }> = ({ lang }) => {
  const content = translations[lang];

  const formatUrl = (url: string) => {
    if (!url) return '';
    return url.replace(/ /g, '%20');
  };

  const heroImageUrl = "https://srv1050-files.hstgr.io/e830b8ef30277c95/files/beta%20alanine/beta-alanine-o9aj9l0mw.png";

  return (
    <div className="ba-article" id="capture-article" style={{ all: 'initial', display: 'block', fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&family=Playfair+Display:wght@700;900&display=swap');
        
        .ba-article * { box-sizing: border-box; }
        .ba-article {
            --ba-background: #000;
            --ba-foreground: #fff;
            --ba-card: #0c0c0c;
            --ba-primary: #ff8c00;
            --ba-muted-fg: #a1a1aa;
            --ba-border: #1f1f23;
            --ba-gold: #daa520;
            color: var(--ba-foreground);
            line-height: 1.8;
            max-width: 900px;
            margin: 0 auto;
            padding: 0;
            background: var(--ba-background);
        }
        .ba-article h1, .ba-article h2, .ba-article h3, .ba-article h4 {
            font-family: 'Playfair Display', serif;
            font-weight: 900;
            margin-bottom: 0.5em;
            color: var(--ba-foreground);
        }
        .ba-article h1 { font-size: clamp(2.5rem, 8vw, 4.5rem); line-height: 1.1; margin-bottom: 0.2em; }
        .ba-article h2 { font-size: 2.2rem; border-bottom: 1px solid var(--ba-border); padding-bottom: 0.5rem; margin-top: 4rem; }
        .ba-article h3 { font-size: 1.6rem; color: var(--ba-gold); margin-top: 2rem; }
        .ba-article h4 { font-size: 1.2rem; color: #fff; }
        .ba-article p { margin-bottom: 1.5rem; color: var(--ba-muted-fg); font-size: 1.1rem; }

        .ba-article .ba-hero {
            position: relative;
            min-height: 85vh;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            border-radius: 0 0 50px 50px;
            background: #000;
            text-align: center;
            margin-bottom: 60px;
        }
        .ba-article .ba-hero-img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: 1;
            filter: brightness(0.7);
        }
        .ba-article .ba-hero-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,1) 100%);
            z-index: 2;
        }
        .ba-article .ba-hero-content {
            position: relative;
            z-index: 3;
            padding: 80px 24px;
            width: 100%;
            max-width: 800px;
        }
        .ba-article .badge {
            background: var(--ba-primary);
            color: #000;
            padding: 8px 24px;
            border-radius: 100px;
            font-weight: 900;
            font-size: 0.8rem;
            text-transform: uppercase;
            display: inline-block;
            margin-bottom: 35px;
            letter-spacing: 1px;
        }
        .ba-article .ba-subtitle {
          color: #fff;
          font-weight: 700;
          font-size: 1.5rem;
          margin-bottom: 2rem;
          text-shadow: 0 2px 10px rgba(0,0,0,0.5);
        }
        .ba-article .ba-intro-text {
          color: rgba(255,255,255,0.9);
          font-size: 1.15rem;
          max-width: 700px;
          margin: 0 auto 3rem;
          line-height: 1.7;
        }
        .ba-article .ba-stats-container {
            display: flex;
            justify-content: center;
            gap: 50px;
            flex-wrap: wrap;
            margin-top: 40px;
        }
        .ba-article .ba-stat-item {
            text-align: center;
        }
        .ba-article .ba-stat-val { 
            font-size: 3.2rem; 
            font-weight: 900; 
            color: var(--ba-primary); 
            line-height: 1;
            display: block;
            margin-bottom: 8px;
            text-shadow: 0 0 30px rgba(255,140,0,0.3);
        }
        .ba-article .ba-stat-lab { 
            font-size: 11px; 
            text-transform: uppercase; 
            letter-spacing: 2px; 
            font-weight: 800; 
            color: #fff;
            opacity: 0.9;
        }

        .ba-article .ba-content-wrapper {
          padding: 0 24px;
        }

        .ba-article .ba-card-box {
            background: var(--ba-card);
            border: 1px solid var(--ba-border);
            border-radius: 32px;
            padding: 48px;
            margin-bottom: 40px;
        }
        .ba-article .ba-ad-box {
            display: flex; gap: 40px; align-items: center;
            background: linear-gradient(135deg, #111 0%, #050505 100%);
            border: 1px solid var(--ba-border); border-radius: 24px;
            padding: 32px; margin: 48px 0;
        }
        .ba-article .ba-ad-img { 
            width: 180px; height: 180px; background: #080808; 
            border-radius: 20px; border: 1px solid var(--ba-border); 
            display: flex; align-items: center; justify-content: center; flex-shrink: 0; 
        }
        .ba-article .ba-ad-img img { width: 90%; height: 90%; object-fit: contain; }
        .ba-article .ba-btn { 
            background: var(--ba-primary); color: #fff !important; 
            padding: 16px 32px; border-radius: 12px; text-decoration: none; 
            font-weight: 900; display: inline-block; transition: 0.3s;
            text-transform: uppercase; font-size: 0.9rem;
            box-shadow: 0 10px 20px rgba(255,140,0,0.2);
        }
        .ba-article .ba-btn:hover { transform: translateY(-2px); box-shadow: 0 15px 30px rgba(255,140,0,0.3); }
        
        .ba-article .ba-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 24px;
            margin-bottom: 48px;
        }
        .ba-article .ba-expert-card {
            background: var(--ba-card);
            border: 1px solid var(--ba-border);
            padding: 32px;
            border-radius: 24px;
            transition: border-color 0.3s;
        }
        .ba-article .ba-expert-card:hover { border-color: var(--ba-gold); }

        .ba-article .ba-dosage-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 24px;
            margin-top: 32px;
        }
        .ba-article .ba-dosage-card {
            background: #000;
            padding: 32px;
            border-radius: 24px;
            border: 1px solid var(--ba-border);
            text-align: center;
        }
        .ba-article .ba-dosage-card.featured { border-color: var(--ba-primary); box-shadow: 0 0 20px rgba(255,140,0,0.1); }
        .ba-article .ba-dosage-title { font-size: 0.75rem; font-weight: 900; color: var(--ba-primary); text-transform: uppercase; letter-spacing: 2px; display: block; margin-bottom: 12px; }
        .ba-article .ba-dosage-val { font-size: 3rem; font-weight: 900; color: #fff; line-height: 1; margin-bottom: 8px; }

        .ba-article .ba-table-wrap { overflow-x: auto; margin: 48px 0; border-radius: 24px; border: 1px solid var(--ba-border); background: #080808; }
        .ba-article table { width: 100%; border-collapse: collapse; }
        .ba-article th { background: #111; padding: 24px; text-align: left; font-size: 13px; text-transform: uppercase; color: var(--ba-gold); border-bottom: 2px solid var(--ba-border); letter-spacing: 1px; }
        .ba-article td { padding: 24px; border-top: 1px solid var(--ba-border); font-size: 16px; color: #e5e7eb; }
        .ba-article td:first-child { font-weight: 800; color: #fff; }

        .ba-article .ba-faq-item { border-bottom: 1px solid var(--ba-border); padding: 24px 0; }
        .ba-article .ba-faq-q { font-weight: 900; color: #fff; font-size: 1.2rem; margin-bottom: 12px; }
        .ba-article .ba-faq-a { color: var(--ba-muted-fg); font-size: 1.05rem; }

        .ba-article .ba-footer {
            background: #0a0a0a;
            border: 1px solid var(--ba-border);
            padding: 40px;
            border-radius: 32px;
            margin-top: 80px;
            text-align: center;
        }
        .ba-article .ba-footer p { font-size: 0.85rem; color: #666; margin: 0; text-align: justify; }

        @media (max-width: 768px) {
            .ba-article .ba-hero { min-height: 60vh; border-radius: 0 0 30px 30px; }
            .ba-article h1 { font-size: 2.8rem; }
            .ba-article .ba-stats-container { gap: 30px; }
            .ba-article .ba-stat-val { font-size: 2.2rem; }
            .ba-article .ba-ad-box { flex-direction: column; text-align: center; padding: 24px; }
            .ba-article .ba-ad-img { margin: 0 auto; }
            .ba-article .ba-card-box { padding: 32px 24px; }
        }
      `}</style>

      {/* HERO SECTION */}
      <div className="ba-hero">
        <img src={formatUrl(heroImageUrl)} className="ba-hero-img" alt="Beta-Alanine Header" />
        <div className="ba-hero-overlay"></div>
        <div className="ba-hero-content">
          <span className="badge">{content.badge}</span>
          <h1>{content.title}</h1>
          <div className="ba-subtitle">{content.subtitle}</div>
          <p className="ba-intro-text">{content.intro}</p>
          <div className="ba-stats-container">
            <div className="ba-stat-item">
              <span className="ba-stat-val">{content.stat1.num}</span>
              <span className="ba-stat-lab">{content.stat1.label}</span>
            </div>
            <div className="ba-stat-item">
              <span className="ba-stat-val">{content.stat2.num}</span>
              <span className="ba-stat-lab">{content.stat2.label}</span>
            </div>
            <div className="ba-stat-item">
              <span className="ba-stat-val">{content.stat3.num}</span>
              <span className="ba-stat-lab">{content.stat3.label}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="ba-content-wrapper">
        {/* DEFINITION & AD 1 */}
        <section className="ba-card-box">
          <h2>{content.definition.title}</h2>
          <p>{content.definition.p1}</p>
          <div className="ba-ad-box">
            <div className="ba-ad-img"><img src={formatUrl(content.ad1.img)} alt="Recommended Product" /></div>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 12px', color: 'var(--ba-primary)', fontFamily: 'Inter, sans-serif' }}>{content.ad1.title.replace('<span>', '').replace('</span>', '')}</h3>
              <ul style={{ paddingLeft: '20px', margin: '0 0 24px', fontSize: '0.95rem', color: '#d1d5db' }}>
                  {content.ad1.benefits.map((b, i) => <li key={i} style={{ marginBottom: '6px' }}>{b}</li>)}
              </ul>
              <a href={content.ad1.url} className="ba-btn">{content.ad1.cta}</a>
            </div>
          </div>
          <p>{content.definition.p2}</p>
        </section>

        {/* EXPERT GRID */}
        <div className="ba-grid">
          <div className="ba-expert-card"><h3>{content.fiberSection.title}</h3><p>{content.fiberSection.desc}</p></div>
          <div className="ba-expert-card"><h3>{content.taurineSection.title}</h3><p>{content.taurineSection.desc}</p></div>
          <div className="ba-expert-card" style={{ border: '1px solid var(--ba-gold)', background: 'rgba(218,165,32,0.02)' }}>
            <h3>{content.vegeSection.title}</h3>
            <p>{content.vegeSection.desc}</p>
          </div>
        </div>

        {/* BENEFITS */}
        <section className="ba-card-box">
          <h2>{content.benefits.title}</h2>
          <p>{content.benefits.intro}</p>
          <div className="ba-grid" style={{ margin: '32px 0' }}>
              {[content.benefits.b1, content.benefits.b2, content.benefits.b3, content.benefits.b4].map((b, i) => (
                  <div key={i} style={{ borderLeft: '4px solid var(--ba-primary)', paddingLeft: '20px', background: '#0a0a0a', padding: '24px', borderRadius: '0 16px 16px 0' }}>
                      <h4 style={{ margin: '0 0 8px' }}>{b.title}</h4>
                      <p style={{ fontSize: '0.95rem', margin: 0 }}>{b.desc}</p>
                  </div>
              ))}
          </div>
        </section>

        {/* DOSAGE */}
        <section className="ba-card-box">
          <h2>{content.dosage.title}</h2>
          <p>{content.dosage.intro}</p>
          <div className="ba-dosage-grid">
              <div className="ba-dosage-card featured">
                  <span className="ba-dosage-title">{content.dosage.d1.title}</span>
                  <div className="ba-dosage-val">{content.dosage.d1.value}</div>
                  <p style={{ margin: 0, fontSize: '0.95rem' }}>{content.dosage.d1.desc}</p>
              </div>
              <div className="ba-dosage-card">
                  <span className="ba-dosage-title" style={{ color: '#888' }}>{content.dosage.d3.title}</span>
                  <div className="ba-dosage-val">{content.dosage.d3.value}</div>
                  <p style={{ margin: 0, fontSize: '0.95rem' }}>{content.dosage.d3.desc}</p>
              </div>
          </div>
          <div className="ba-ad-box" style={{ background: 'linear-gradient(135deg, #051a05 0%, #000 100%)', borderColor: '#1e3a1e' }}>
            <div className="ba-ad-img"><img src={formatUrl(content.ad3.img)} alt="SR Product" /></div>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 12px', color: '#4ade80', fontFamily: 'Inter, sans-serif' }}>{content.ad3.title.replace('<span>', '').replace('</span>', '')}</h3>
              <p style={{ fontSize: '0.95rem', marginBottom: '24px' }}>{content.ad3.benefits[0]} & {content.ad3.benefits[1]}</p>
              <a href={content.ad3.url} className="ba-btn" style={{ background: '#4ade80', color: '#000 !important' }}>{content.ad3.cta}</a>
            </div>
          </div>
        </section>

        {/* TABLE */}
        <section id="comparison">
          <h2 style={{ textAlign: 'center' }}>{content.comparison.title}</h2>
          <div className="ba-table-wrap">
              <table>
                  <thead>
                      <tr>{content.comparison.headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                      {content.comparison.products.map((p, i) => (
                          <tr key={i}>
                              <td>{p.name}</td>
                              <td>{p.target}</td>
                              <td style={{ color: 'var(--ba-primary)' }}>{p.purity}</td>
                              <td style={{ color: p.sideEffects.toLowerCase().includes('nulo') || p.sideEffects.toLowerCase().includes('none') ? '#4ade80' : 'inherit' }}>{p.sideEffects}</td>
                              <td style={{ textAlign: 'center' }}>
                                <a href="#" style={{ color: var(--ba-gold), fontWeight: 900, textDecoration: 'none', fontSize: '13px' }}>{p.price}</a>
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="ba-card-box">
          <h2>{content.faq.title}</h2>
          {content.faq.items.map((item, i) => (
              <div key={i} className="ba-faq-item">
                  <div className="ba-faq-q">{item.q}</div>
                  <div className="ba-faq-a">{item.a}</div>
              </div>
          ))}
        </section>

        {/* FOOTER */}
        <div className="ba-footer">
          <p>{content.footer.disclaimer}</p>
          <div style={{ marginTop: '24px', fontSize: '11px', color: '#444', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 800 }}>
            MAJ: {content.footer.updated} • {content.footer.readingTime}
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('FR');

  const copyStaticHtml = () => {
    const articleHtml = document.getElementById('capture-article')?.outerHTML;
    if (!articleHtml) return;

    // We clean up the React internal attributes and specific styling for the export
    const fullPageHtml = `<!DOCTYPE html>
<html lang="${lang.toLowerCase()}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${translations[lang].title} - ${translations[lang].subtitle}</title>
    <style>
      body { background: black; margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; -webkit-font-smoothing: antialiased; }
      /* All styles are embedded within the capture-article div, so this simple body reset is enough */
    </style>
</head>
<body>
    ${articleHtml}
</body>
</html>`;

    navigator.clipboard.writeText(fullPageHtml);
    alert(`Le code HTML 1:1 pour la version ${lang} a été copié dans votre presse-papier !`);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white py-12 px-4">
      {/* Navigation and Export Tool */}
      <div className="max-w-5xl mx-auto mb-16 flex flex-col items-center gap-8 sticky top-6 z-50">
        <div className="flex flex-wrap justify-center gap-3 backdrop-blur-xl bg-black/60 p-4 rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {(['FR', 'EN', 'DE', 'ES', 'IT', 'PT'] as Language[]).map((l) => (
            <button 
              key={l} 
              onClick={() => setLang(l)} 
              className={`px-7 py-3 rounded-2xl font-black transition-all duration-300 ${
                  lang === l 
                      ? 'bg-orange-600 text-white scale-110 shadow-[0_0_30px_rgba(234,88,12,0.5)] border border-orange-400/30' 
                      : 'bg-zinc-900/80 text-zinc-500 hover:text-zinc-300 border border-transparent'
              }`}>
              {l}
            </button>
          ))}
        </div>
        
        <button 
          onClick={copyStaticHtml} 
          className="group relative flex items-center gap-4 bg-white text-black px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.15)] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-orange-600">
              <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
            </svg>
            Copier le Code HTML ${lang}
        </button>
      </div>

      <main className="max-w-5xl mx-auto shadow-[0_0_100px_rgba(0,0,0,1)] rounded-[50px] overflow-hidden">
        <ArticleComponent lang={lang} />
      </main>
      
      <div className="mt-20 text-center text-zinc-700 font-mono text-xs uppercase tracking-[0.3em]">
        Beta-Alanine Scientific Engine © 2026
      </div>
    </div>
  );
};

export default App;
