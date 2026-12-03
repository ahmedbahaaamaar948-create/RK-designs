import crypto from 'node:crypto';

export const SESSION_COOKIE_NAME = 'rk_owner_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getSessionSecret() {
  return process.env.OWNER_SESSION_SECRET?.trim()
    || process.env.OWNER_PASSWORD?.trim()
    || '';
}

export function safeEqualStrings(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function parseCookies(cookieHeader = '') {
  const result = {};
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) result[key] = decodeURIComponent(val);
  }
  return result;
}

export function createOwnerSessionToken() {
  const secret = getSessionSecret();
  if (!secret) return null;
  const payload = Buffer.from(JSON.stringify({ role: 'owner', exp: Date.now() + SESSION_TTL_MS })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyOwnerSessionToken(token) {
  const secret = getSessionSecret();
  if (!secret || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (!safeEqualStrings(sig, expectedSig)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.role === 'owner' && typeof data.exp === 'number' && data.exp > Date.now();
  } catch {
    return false;
  }
}

export function isOwnerAuthenticated(req) {
  const cookies = parseCookies(req.headers.cookie || '');
  if (verifyOwnerSessionToken(cookies[SESSION_COOKIE_NAME])) {
    return true;
  }
  const adminKey = process.env.ADMIN_API_KEY?.trim();
  const providedKey = req.get('x-admin-key');
  if (adminKey && providedKey && safeEqualStrings(providedKey, adminKey)) {
    return true;
  }
  return false;
}

export function requireOwnerAuth(req, res, next) {
  if (!process.env.OWNER_PASSWORD?.trim() && !process.env.ADMIN_API_KEY?.trim()) {
    return res.status(503).json({ success: false, message: 'Owner authentication is not configured.' });
  }
  if (!isOwnerAuthenticated(req)) {
    return res.status(401).json({ success: false, message: 'Owner login required.' });
  }
  return next();
}
