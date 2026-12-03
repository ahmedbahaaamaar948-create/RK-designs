import { ArrowDown } from 'lucide-react';
import Button from '../components/Button';

function Blueprint({ heroImageUrl }) {
  return (
    <div className="art-frame" aria-label="Structural engineering visual">
      <div className="art-label">STRUCTURAL SYSTEMS / DETAIL 001</div>
      <div className="blueprint">
        {heroImageUrl ? (
          <img className="hero-photo" src={heroImageUrl} alt="RK Designs featured structural work" />
        ) : (
          <svg viewBox="0 0 460 470" fill="none" aria-hidden="true">
            <g stroke="#dcc39e" strokeWidth="1.3" opacity=".88">
              <path d="M70 390V145L220 58L370 145V390Z"/><path d="M70 145L220 235L370 145M220 235V58M70 145L220 145L370 145"/>
              <path d="M70 205L220 295L370 205M70 270L220 360L370 270M70 330L170 390M370 330L270 390"/>
              <path d="M120 116V360M170 87V390M270 87V390M320 116V360" opacity=".65"/><path d="M40 410H400M40 420H400M55 430H385" opacity=".5"/>
              <path d="M35 145H395M220 35V440" strokeDasharray="4 7" opacity=".45"/>
            </g>
            <g stroke="#f4eade" strokeWidth=".8" opacity=".65"><path d="M70 145L370 390M370 145L70 390M70 205L320 390M120 390L370 205"/></g>
            <g fill="#dcc39e">{[[70,145],[220,58],[370,145],[70,390],[370,390],[220,235]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />)}</g>
          </svg>
        )}
      </div>
      <div className="art-chip chip-top">ENGINEERED WITH INTENT<span>01 / 03</span></div>
      <div className="art-chip chip-bottom">STRUCTURAL<br />CLARITY<span>↗</span></div>
      <div className="art-cross">＋</div>
    </div>
  );
}

export default function HeroSection({ profile }) {
  return (
    <section className="hero" id="home"><div className="hero-grid" aria-hidden="true" />
      <div className="wrap hero-content">
        <div className="hero-copy-block">
          <div className="eyebrow">{profile?.heroEyebrow || 'Engineering the built world'}</div>
          <h1>{profile?.heroTitle || 'Redefining engineering excellence through'} <span>{profile?.heroTitleHighlight || 'smarter systems.'}</span></h1>
          <p className="hero-description">{profile?.heroDescription}</p>
          <div className="hero-actions"><Button href="#services">Explore our services</Button><Button href="#projects" variant="ghost">View selected work</Button></div>
          <div className="hero-note"><strong>{profile?.heroNoteTitle || 'DESIGN. COORDINATE. DELIVER.'}</strong><span className="rule" /><span>{profile?.heroNoteSubtitle || 'Built for real-world execution'}</span></div>
          <a className="scroll-cue" href="#services"><ArrowDown size={14} /> Scroll to explore</a>
        </div>
        <div className="hero-art"><Blueprint heroImageUrl={profile?.heroImageUrl} /></div>
      </div>
    </section>
  );
}
