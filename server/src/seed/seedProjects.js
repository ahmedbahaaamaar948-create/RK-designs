import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import Project from '../models/Project.js';
import SiteProfile from '../models/SiteProfile.js';
import { DEFAULT_PROFILE } from '../controllers/profileController.js';

const legacyPlaceholderSlugs = [
  'deep-shaft-pump-stations',
  'mixed-use-malls',
  'residential-villas',
];

export const portfolioProjects = [
  {
    title: 'Metro Line 3, HSR & Bridges',
    slug: 'metro-line-3-hsr-bridges',
    category: 'Transportation · Eurocode / AASHTO',
    location: 'Egypt & UAE',
    description:
      'Structural design and review across Greater Cairo Metro (Line 3), High-Speed Rail (HSR) Phase 1, New Capital Transportation, Remaya Square Tunnel, RO-RO Terminal, Thomama Steel Bridges, and BHS Underground Center (UAE).',
    imageUrl: '/portfolio/structural-model-01.jpg',
    tags: ['Metro Line 3', 'HSR Phase 1', 'Bridges & Tunnels'],
    featured: true,
    published: true,
  },
  {
    title: 'Saudi Water & Pump Stations',
    slug: 'saudi-water-pump-stations',
    category: 'Water Infrastructure · SBC / ACI',
    location: 'Saudi Arabia',
    description:
      'Deep shaft pump stations and water infrastructure packages across Saudi Arabia, including PS Jeddah Airport, Jeddah LTOM, Dammam 3 Project, STP Al Khobar AYC, and Jubail WIP P1 & P2.',
    imageUrl: '/portfolio/structural-model-02.jpg',
    tags: ['PS Jeddah Airport', 'Deep Shaft Pump Station', 'SBC / ACI'],
    featured: false,
    published: true,
  },
  {
    title: 'Nexus Hub & Mixed-Use Malls',
    slug: 'nexus-hub-mixed-use-malls',
    category: 'Commercial · Egypt / ECP',
    location: 'Egypt',
    description:
      'Multi-story mixed-use commercial and hospitality structural design in Egypt, including Nexus Hub Mixed-Use Mall, Waterway The View, My Otel 5A, N2 SPA, T51 Royal, and KENAN.',
    imageUrl: '/portfolio/structural-model-03.jpg',
    tags: ['Nexus Hub', 'Waterway The View', 'Design · ECP'],
    featured: false,
    published: true,
  },
  {
    title: 'NREH Ras ElHekma & Retail',
    slug: 'nreh-ras-elhekma-retail',
    category: 'Mixed-Use · Egypt / ECP',
    location: 'North Coast & Cairo, Egypt',
    description:
      'Mixed-use coastal and commercial buildings covering NREH Ras ElHekma Project, PHNC Admin Park, R 55 Service, Lulu Hypermarket, Elmansorya Hotel, Nebu Mall, and Mall Ninty.',
    imageUrl: '/portfolio/structural-model-04.jpg',
    tags: ['Ras ElHekma', 'PHNC Admin Park', 'Design & Review'],
    featured: false,
    published: true,
  },
  {
    title: 'The Master THREE.14 & MU23',
    slug: 'the-master-three14-mu23',
    category: 'Post-Tension · Egypt / ECP',
    location: 'New Cairo & New Capital',
    description:
      'Post-tensioned structural design and independent review for major commercial developments including The Master New Cairo Mall THREE.14 and MU23 New Capital.',
    imageUrl: '/portfolio/structural-model-05.jpg',
    tags: ['Post-Tensioned', 'THREE.14', 'MU23 New Capital'],
    featured: false,
    published: true,
  },
  {
    title: 'Universities & Healthcare',
    slug: 'universities-healthcare-clinical',
    category: 'Education & Clinical · Egypt / ECP',
    location: 'Egypt',
    description:
      'Academic, clinical, and healthcare structural engineering packages including Al-Fayoum University Pharmacy College, ADM Fayoum University, Al-Hayah University Hospital, and Kattameya Gate Clinical.',
    imageUrl: '/portfolio/structural-model-06.jpg',
    tags: ['Al-Fayoum University', 'Healthcare', 'Design & Review'],
    featured: false,
    published: true,
  },
];

async function run() {
  const connected = await connectDatabase();
  if (!connected) {
    console.error('Cannot seed projects because MONGODB_URI is not configured.');
    process.exitCode = 1;
    return;
  }

  await Project.deleteMany({ slug: { $in: legacyPlaceholderSlugs } });

  for (const project of portfolioProjects) {
    await Project.updateOne({ slug: project.slug }, { $set: project }, { upsert: true });
  }

  const { ownerName, ownerRole, ownerBio, heroImageUrl, ...insertProfileDefaults } = DEFAULT_PROFILE;
  await SiteProfile.updateOne(
    { key: 'main' },
    {
      $set: { ownerName, ownerRole, ownerBio, heroImageUrl },
      $setOnInsert: { key: 'main', ...insertProfileDefaults },
    },
    { upsert: true },
  );

  const count = await Project.countDocuments({ published: true });
  console.log(`Seed complete. Published projects in MongoDB: ${count}`);
  await mongoose.disconnect();
}

run().catch(async (error) => {
  console.error('Project seed failed:', error);
  await mongoose.disconnect();
  process.exit(1);
});
