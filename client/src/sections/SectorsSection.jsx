import { ArrowUpRight } from 'lucide-react';
import Button from '../components/Button';
import { sectors } from '../data/content';

export default function SectorsSection() {
  return (
    <section className="section sectors" id="sectors"><div className="wrap sectors-layout">
      <div className="sector-lead"><div className="kicker">Who we work with</div><h2 className="section-title">One technical partner. Many project realities.</h2>
        <p>We partner with public and private organizations to deliver execution-aware structural solutions tailored to each project's priorities, delivery model, and operating environment.</p>
        <Button href="#contact">Discuss your project</Button>
      </div>
      <div className="sector-list">{sectors.map(([title, description], index) => <article className="sector" key={title}>
        <span className="sector-num">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight className="sector-arrow" size={17} />
      </article>)}</div>
    </div></section>
  );
}