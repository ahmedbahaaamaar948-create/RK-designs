export default function SectionHeading({ kicker, title, intro }) {
  return (
    <div className="section-head">
      <div><div className="kicker">{kicker}</div><h2 className="section-title">{title}</h2></div>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}