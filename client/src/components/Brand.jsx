import { Link } from 'react-router-dom';

export default function Brand({ footer = false, brandName = 'RK DESIGNS', brandTagline = 'STRUCTURAL ENGINEERING' }) {
  return (
    <Link className={`brand ${footer ? 'brand-footer' : ''}`} to="/#home" aria-label={`${brandName} home`}>
      <span className="brand-mark brand-mark-logo">
        <img className="brand-logo-img" src="/rk-designs-logo.png" alt={`${brandName} logo`} />
      </span>
      <span className="brand-word">{brandName}<small>{brandTagline}</small></span>
    </Link>
  );
}
