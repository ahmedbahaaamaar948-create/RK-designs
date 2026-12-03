import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Brand from './Brand';
import { useActiveSection } from '../hooks/useActiveSection';

const links = [
  ['services', 'Services'], ['sectors', 'Sectors'], ['approach', 'Our approach'], ['projects', 'Selected work'],
];

export default function Header({ profile }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(['home', ...links.map(([id]) => id), 'contact']);
  const close = () => setMenuOpen(false);
  return (
    <header className={`site-header ${active !== 'home' ? 'is-scrolled' : ''}`}>
      <div className="wrap header-inner">
        <Brand brandName={profile?.brandName} brandTagline={profile?.brandTagline} />
        <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={close} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={close}>Start a project <span>↗</span></a>
        </nav>
      </div>
    </header>
  );
}
