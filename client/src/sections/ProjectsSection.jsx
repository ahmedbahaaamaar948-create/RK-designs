import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DetailModal from '../components/DetailModal';
import { initialProjects } from '../data/content';
import { fetchProjects } from '../services/api';

export default function ProjectsSection() {
  const [projects, setProjects] = useState(initialProjects);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let active = true;
    fetchProjects().then((data) => {
      if (active && Array.isArray(data) && data.length) {
        setProjects(data.map((project, index) => ({
          ...project,
          visual: project.visual || ['visual-one', 'visual-two', 'visual-three'][index % 3],
          tags: project.tags?.length ? project.tags : [project.category, project.location].filter(Boolean),
        })));
      }
    }).catch(() => { /* Keep built-in portfolio content if the API/database is offline. */ });
    return () => { active = false; };
  }, []);

  return (
    <section className="section projects" id="projects"><div className="wrap">
      <SectionHeading kicker="Selected work" title={<>Experience that travels<br />with the package.</>} intro="Hover across any longitudinal tab to open the project showcase, or click to inspect the full structural sheet." />
      <div className="project-tabs" role="region" aria-label="Selected RK Designs projects">
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          const indexLabel = String(index + 1).padStart(2, '0');
          return (
            <button
              type="button"
              key={project._id || project.id || project.slug}
              className={`project-tab ${isActive ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => {
                if (isActive) setSelected(project);
                else setActiveIndex(index);
              }}
              aria-expanded={isActive}
            >
              <div className={`project-tab-visual ${project.visual || ['visual-one', 'visual-two', 'visual-three'][index % 3]}`} aria-hidden="true">
                {project.imageUrl ? (
                  <img className="project-tab-image" src={project.imageUrl} alt={project.title} loading="lazy" />
                ) : (
                  <ProjectSketch variant={index % 3} />
                )}
              </div>

              <div className="project-tab-collapsed" aria-hidden={isActive}>
                <span className="project-tab-num">{indexLabel}</span>
                <span className="project-tab-spine">{project.title}</span>
                <ArrowUpRight size={14} className="project-tab-arrow" />
              </div>

              <div className="project-tab-open" aria-hidden={!isActive}>
                <div className="project-tab-top">
                  <span className="project-tab-badge">{indexLabel} / {String(projects.length).padStart(2, '0')}</span>
                  <span className="project-tab-cat">{project.category || project.location}</span>
                </div>
                <div className="project-tab-bottom">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tab-footer">
                    <div className="project-tab-tags">
                      {(project.tags || []).slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <span className="project-tab-cta">
                      Inspect sheet <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <div className="project-foot"><span>Portfolio slides &amp; tables from the RK Designs 2026 showcase.</span><span>Hover any tab to expand; click to open full view.</span></div>
    </div><DetailModal item={selected} kind="project" onClose={() => setSelected(null)} /></section>
  );
}

function ProjectSketch({ variant }) {
  if (variant === 1) return <svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M35 260V100L120 55L205 100V260M120 55V260M35 150H205M235 260V80L330 30L425 80V260M330 30V260M235 140H425M20 270H470" /></g></svg>;
  if (variant === 2) return <svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M40 260V145L145 75L250 145V260M250 260V145L355 75L460 145V260M145 75V260M355 75V260M20 260H480M40 185H250M250 185H460M85 115V260M205 115V260M295 115V260M415 115V260" /></g></svg>;
  return <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M55 520V190L300 70L545 190V520M55 190L300 330L545 190M300 70V600M55 270L300 410L545 270M55 355L300 495L545 355M110 162V550M165 135V550M220 108V550M380 108V550M435 135V550M490 162V550" /></g></svg>;
}
