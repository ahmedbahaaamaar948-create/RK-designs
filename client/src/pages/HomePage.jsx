import { useEffect, useState } from 'react';
import SiteLayout from '../layouts/SiteLayout';
import HeroSection from '../sections/HeroSection';
import ServicesSection from '../sections/ServicesSection';
import SectorsSection from '../sections/SectorsSection';
import ApproachSection from '../sections/ApproachSection';
import ProjectsSection from '../sections/ProjectsSection';
import ContactSection from '../sections/ContactSection';
import RollingCounter from '../components/RollingCounter';
import { defaultProfile, proofCounters } from '../data/content';
import { fetchProfile } from '../services/api';

export default function HomePage() {
  const [profile, setProfile] = useState(defaultProfile);
  const [counterReplays, setCounterReplays] = useState(() => proofCounters.map(() => 0));

  useEffect(() => {
    let active = true;
    fetchProfile()
      .then((data) => {
        if (active && data) setProfile((current) => ({ ...current, ...data }));
      })
      .catch(() => { /* Keep default profile content if API is unavailable. */ });
    return () => { active = false; };
  }, []);

  const replayCounter = (index) => {
    setCounterReplays((prev) => prev.map((count, i) => (i === index ? count + 1 : count)));
  };

  const hasOwnerProfile = Boolean(profile.ownerName || profile.ownerBio || profile.ownerPhotoUrl);

  return (
    <SiteLayout profile={profile}>
      <HeroSection profile={profile} />
      <section className="metrics" aria-label="Documented engineering metrics">
        <div className="wrap metrics-row">
          {proofCounters.map((item, index) => (
            <div
              className="metric"
              key={item.id}
              tabIndex={0}
              onMouseEnter={() => replayCounter(index)}
              onFocus={() => replayCounter(index)}
            >
              <RollingCounter
                target={item.target}
                decimals={item.decimals}
                prefix={item.prefix}
                suffix={item.suffix}
                delay={index * 120}
                replayTrigger={counterReplays[index]}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>
      <ServicesSection />
      <SectorsSection />
      <ApproachSection />
      <ProjectsSection />
      {hasOwnerProfile && (
        <section className="owner-profile-band">
          <div className="wrap owner-profile-card">
            {profile.ownerPhotoUrl && (
              <img className="owner-profile-photo" src={profile.ownerPhotoUrl} alt={profile.ownerName || 'Principal engineer'} />
            )}
            <div className="owner-profile-copy">
              <div className="kicker">Leadership & Profile</div>
              {profile.ownerName && <h2>{profile.ownerName}</h2>}
              {profile.ownerRole && <p className="owner-profile-role">{profile.ownerRole}</p>}
              {profile.ownerBio && <p className="owner-profile-bio">{profile.ownerBio}</p>}
            </div>
          </div>
        </section>
      )}
      <ContactSection profile={profile} />
    </SiteLayout>
  );
}
