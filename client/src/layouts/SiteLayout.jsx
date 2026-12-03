import Header from '../components/Header';
import Footer from '../components/Footer';

export default function SiteLayout({ profile, children }) {
  return <><Header profile={profile} /><main>{children}</main><Footer profile={profile} /></>;
}
