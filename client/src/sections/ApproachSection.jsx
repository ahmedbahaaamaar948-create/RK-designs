import SectionHeading from '../components/SectionHeading';
import { codeFamilies, strengths } from '../data/content';

export default function ApproachSection() {
  return (
    <section className="section" id="approach"><div className="wrap">
      <SectionHeading kicker="The RK difference" title={<>Better engineering is<br />a better system.</>} intro="Strong outcomes come from more than calculations. They require disciplined workflows, grounded judgment, and coordination from concept through execution." />
      <div className="why-grid">{strengths.map(([num, title, description]) => <article className="why-card" key={num}>
        <span className="why-num">{num}</span><h3>{title}</h3><p>{description}</p>
      </article>)}</div>
      <div className="code-strip" aria-label="Supported structural design codes">
        <span className="code-strip-label">Technical Language</span>
        <div className="code-pills">
          {codeFamilies.map((code) => <span className="code-pill" key={code}>{code}</span>)}
        </div>
      </div>
    </div></section>
  );
}
