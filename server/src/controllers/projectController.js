import Project from '../models/Project.js';

export async function getProjects(req, res, next) {
  try {
    if (Project.db.readyState !== 1) {
      return res.status(503).json({ success: false, message: 'Database is not connected.' });
    }
    const filter = { published: true };
    if (req.query.featured === 'true') filter.featured = true;
    const projects = await Project.find(filter).sort({ featured: -1, createdAt: -1 }).lean();
    return res.json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    return next(error);
  }
}

export async function getProjectBySlug(req, res, next) {
  try {
    if (Project.db.readyState !== 1) {
      return res.status(503).json({ success: false, message: 'Database is not connected.' });
    }
    const project = await Project.findOne({ slug: req.params.slug, published: true }).lean();
    if (!project) return res.status(404).json({ success: false, message: 'Project not found.' });
    return res.json({ success: true, data: project });
  } catch (error) {
    return next(error);
  }
}
