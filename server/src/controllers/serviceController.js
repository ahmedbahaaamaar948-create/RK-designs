import { services } from '../data/services.js';

export function getServices(_req, res) {
  res.json({ success: true, count: services.length, data: services });
}