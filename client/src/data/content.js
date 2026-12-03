export const defaultProfile = {
  brandName: 'RK DESIGNS',
  brandTagline: 'STRUCTURAL ENGINEERING',
  heroEyebrow: 'Engineering the built world',
  heroTitle: 'Redefining engineering excellence through',
  heroTitleHighlight: 'smarter systems.',
  heroDescription:
    'Structural expertise built around the realities of construction. We connect rigorous engineering, practical execution, and value-driven decisions to move projects forward with confidence.',
  heroNoteTitle: 'DESIGN. COORDINATE. DELIVER.',
  heroNoteSubtitle: 'Built for real-world execution',
  heroImageUrl: '/portfolio/hero.jpg',
  ownerName: 'Dr. Reda Khaled',
  ownerRole: 'Founder · RK Designs',
  ownerBio:
    'RK Designs is a Cairo-based structural engineering partner for engineering firms, contractors, and delivery teams that need clear thinking, dependable production, and an experienced second set of eyes—supporting projects from concept to coordination to construction across Eurocode, ECP, AASHTO, and SBC / ACI.',
  ownerPhotoUrl: '',
  contactHeading: "Let's build a smarter solution.",
  contactDescription:
    "Tell us about your structural engineering needs. We'll start with the project objectives, constraints, and the right technical path forward.",
  contactEmail: 'ahmedbahaa948@gmail.com',
  footerCopy: 'Structural design · Coordination · Construction support',
};

export const proofCounters = [
  {
    id: 've-savings',
    prefix: 'EGP ',
    target: 31,
    decimals: 0,
    suffix: 'M+',
    label: 'Documented value-engineering savings',
  },
  {
    id: 'rebar-reduction',
    prefix: '',
    target: 20.5,
    decimals: 1,
    suffix: '%',
    label: 'Reported rebar reduction in VE result',
  },
  {
    id: 'concrete-reduction',
    prefix: '',
    target: 5.3,
    decimals: 1,
    suffix: '%',
    label: 'Reported concrete reduction in VE result',
  },
  {
    id: 'code-families',
    prefix: '',
    target: 4,
    decimals: 0,
    suffix: ' code families',
    label: 'Eurocode / ECP · AASHTO · SBC / ACI',
  },
];

export const codeFamilies = [
  'EUROCODE / ECP',
  'AASHTO',
  'SBC / ACI',
  'RC · PT · STEEL',
];

export const services = [
  { id: '01', type: 'DESIGN', icon: '⌘', title: 'Structural Design Services', description: 'Safe, efficient structural systems developed to meet project requirements and applicable standards.', detail: 'Structural systems developed around project requirements, loading conditions, applicable standards, and construction realities.', tags: ['Structural analysis', 'Design development', 'Code compliance'] },
  { id: '02', type: 'REVIEW', icon: '↗', title: 'Structural Review & Value Engineering', description: 'Independent technical review to improve performance, reduce risk, and identify value opportunities.', detail: 'Independent review of structural assumptions, design alternatives, and practical value opportunities to help teams make informed decisions.', tags: ['Technical review', 'Risk reduction', 'Value alternatives'] },
  { id: '03', type: 'DELIVERY', icon: '▤', title: 'Workshop & Shop Drawings', description: 'Detailed, coordinated drawings that help translate design intent into buildable solutions.', detail: 'Detailed, coordinated drawings that translate structural design intent into clear, buildable information for site teams and fabricators.', tags: ['Shop drawings', 'Execution support', 'Coordination'] },
  { id: '04', type: 'OPTIMIZATION', icon: '◈', title: 'Design Optimization & Cost Studies', description: 'Evidence-led alternatives that balance structural efficiency, cost, and constructability.', detail: 'Compare viable structural options to balance safety, serviceability, material use, cost, and constructability.', tags: ['Option studies', 'Cost efficiency', 'Constructability'] },
  { id: '05', type: 'COORDINATION', icon: '⌗', title: 'Interdisciplinary Coordination & BIM', description: 'Practical collaboration across disciplines to resolve interfaces and reduce clashes and gaps.', detail: 'Coordinate structural information with architectural and building-services disciplines to resolve interfaces and reduce avoidable clashes.', tags: ['BIM integration', 'Clash resolution', 'Team coordination'] },
  { id: '06', type: 'ASSESSMENT', icon: '＋', title: 'Assessment, Strengthening & Repair', description: 'Structural evaluation and tailored interventions for existing buildings and infrastructure.', detail: 'Assess existing structural conditions and develop tailored strengthening, repair, or retrofit strategies based on project needs.', tags: ['Structural assessment', 'Retrofit', 'Repair strategy'] },
];

export const sectors = [
  ['Contractors', 'Execution support, shop drawings, value engineering, and on-site technical resolution.'],
  ['Developers', 'Optimized designs aligned with cost, schedule, and constructability requirements.'],
  ['Government & Public Sector', 'Structural design, assessment, and compliance-driven engineering solutions.'],
  ['Private Sector Companies', 'New developments, structural assessments, strengthening, and retrofit works.'],
  ['Industrial & Utility Operators', 'Structural solutions for operational, industrial, and utility-related facilities.'],
  ['Engineering & Architectural Firms', 'A specialized structural partner for design development, review, and coordination.'],
  ['Fast-Track & Contractor-Led Projects', 'Early execution input and adaptive structural solutions when timing is critical.'],
];

export const strengths = [
  ['01 — PRACTICALITY', 'Execution-aware design', 'Solutions developed with awareness of site constraints, construction sequencing, and real-world implementation.'],
  ['02 — CONSISTENCY', 'System-driven workflows', 'Structured internal processes support consistency, traceability, and reliable outcomes across project stages.'],
  ['03 — EFFICIENCY', 'Value-focused engineering', 'Efficient structural systems that balance safety, performance, and cost without unnecessary complexity.'],
  ['04 — COLLABORATION', 'Strong coordination mindset', 'A technical bridge between designers, contractors, and stakeholders that helps reduce friction and design gaps.'],
  ['05 — EXPERIENCE', 'Practice meets academia', 'Technical depth shaped by hands-on project experience, continuous learning, and a commitment to better methods.'],
  ['06 — ACCOUNTABILITY', 'Clarity at every stage', 'Clear engineering decisions and coordinated deliverables that help project teams move forward with confidence.'],
];

export const initialProjects = [
  {
    id: 'project-1',
    slug: 'metro-line-3-hsr-bridges',
    category: 'Transportation · Eurocode / AASHTO',
    title: 'Metro Line 3, HSR & Bridges',
    location: 'Egypt & UAE',
    description:
      'Structural design and review across Greater Cairo Metro (Line 3), High-Speed Rail (HSR) Phase 1, New Capital Transportation, Remaya Square Tunnel, RO-RO Terminal, Thomama Steel Bridges, and BHS Underground Center (UAE).',
    imageUrl: '/portfolio/structural-model-01.jpg',
    visual: 'visual-one',
    tags: ['Metro Line 3', 'HSR Phase 1', 'Bridges & Tunnels'],
  },
  {
    id: 'project-2',
    slug: 'saudi-water-pump-stations',
    category: 'Water Infrastructure · SBC / ACI',
    title: 'Saudi Water & Pump Stations',
    location: 'Saudi Arabia',
    description:
      'Deep shaft pump stations and water infrastructure packages across Saudi Arabia, including PS Jeddah Airport, Jeddah LTOM, Dammam 3 Project, STP Al Khobar AYC, and Jubail WIP P1 & P2.',
    imageUrl: '/portfolio/structural-model-02.jpg',
    visual: 'visual-two',
    tags: ['PS Jeddah Airport', 'Deep Shaft Pump Station', 'SBC / ACI'],
  },
  {
    id: 'project-3',
    slug: 'nexus-hub-mixed-use-malls',
    category: 'Commercial · Egypt / ECP',
    title: 'Nexus Hub & Mixed-Use Malls',
    location: 'Egypt',
    description:
      'Multi-story mixed-use commercial and hospitality structural design in Egypt, including Nexus Hub Mixed-Use Mall, Waterway The View, My Otel 5A, N2 SPA, T51 Royal, and KENAN.',
    imageUrl: '/portfolio/structural-model-03.jpg',
    visual: 'visual-three',
    tags: ['Nexus Hub', 'Waterway The View', 'Design · ECP'],
  },
  {
    id: 'project-4',
    slug: 'nreh-ras-elhekma-retail',
    category: 'Mixed-Use · Egypt / ECP',
    title: 'NREH Ras ElHekma & Retail',
    location: 'North Coast & Cairo, Egypt',
    description:
      'Mixed-use coastal and commercial buildings covering NREH Ras ElHekma Project, PHNC Admin Park, R 55 Service, Lulu Hypermarket, Elmansorya Hotel, Nebu Mall, and Mall Ninty.',
    imageUrl: '/portfolio/structural-model-04.jpg',
    visual: 'visual-one',
    tags: ['Ras ElHekma', 'PHNC Admin Park', 'Design & Review'],
  },
  {
    id: 'project-5',
    slug: 'the-master-three14-mu23',
    category: 'Post-Tension · Egypt / ECP',
    title: 'The Master THREE.14 & MU23',
    location: 'New Cairo & New Capital',
    description:
      'Post-tensioned structural design and independent review for major commercial developments including The Master New Cairo Mall THREE.14 and MU23 New Capital.',
    imageUrl: '/portfolio/structural-model-05.jpg',
    visual: 'visual-two',
    tags: ['Post-Tensioned', 'THREE.14', 'MU23 New Capital'],
  },
  {
    id: 'project-6',
    slug: 'universities-healthcare-clinical',
    category: 'Education & Clinical · Egypt / ECP',
    title: 'Universities & Healthcare',
    location: 'Egypt',
    description:
      'Academic, clinical, and healthcare structural engineering packages including Al-Fayoum University Pharmacy College, ADM Fayoum University, Al-Hayah University Hospital, and Kattameya Gate Clinical.',
    imageUrl: '/portfolio/structural-model-06.jpg',
    visual: 'visual-three',
    tags: ['Al-Fayoum University', 'Healthcare', 'Design & Review'],
  },
];
