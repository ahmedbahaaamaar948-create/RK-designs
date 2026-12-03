import { Link } from 'react-router-dom';
import Brand from './Brand';

export default function Footer({ profile }) {
  const contactEmail = profile?.contactEmail || 'ahmedbahaa948@gmail.com';
  const brandName = profile?.brandName || 'RK DESIGNS';
  const footerCopy = profile?.footerCopy || 'Structural design · Coordination · Construction support';

  return (
    <footer className="site-footer"><div className="wrap footer-row">
      <Brand footer brandName={brandName} brandTagline={profile?.brandTagline} />
      <div className="footer-copy">© {new Date().getFullYear()} {brandName}. Engineering with intent.<br />{footerCopy}</div>
      <div className="footer-links">
        <a href="#services">Services</a>
        <a href="#projects">Selected work</a>
        <a href={`mailto:${contactEmail}`}>Email RK Designs ↗</a>
        <Link to="/owner">Owner</Link>
      </div>
    </div></footer>
  );
}
