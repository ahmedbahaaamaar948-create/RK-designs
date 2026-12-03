import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DetailModal from '../components/DetailModal';
import { services } from '../data/content';

export default function ServicesSection() {
  const [selected, setSelected] = useState(null);
  return (
    <section className="section" id="services"><div className="wrap">
      <SectionHeading kicker="What we do" title={<>Structural thinking.<br />Practical outcomes.</>} intro="From early design development to construction-stage support, we deliver structural services shaped around project objectives, constraints, and the realities of delivery." />
      <div className="services-grid">{services.map((service) =>
        <button className="service-card" key={service.id} onClick={() => setSelected(service)}>
          <div className="service-top"><span className="service-icon">{service.icon}</span><span className="service-no">{service.id} / {service.type}</span></div>
          <h3>{service.title}</h3><p>{service.description}</p><span className="card-discover">Explore service <ArrowUpRight size={13} /></span>
        </button>
      )}</div>
    </div><DetailModal item={selected} kind="service" onClose={() => setSelected(null)} /></section>
  );
}