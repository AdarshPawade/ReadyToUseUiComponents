import rateLimit from 'express-rate-limit';

/**
 * Escapes special regular expression characters to prevent ReDoS attacks.
 */
export function escapeRegex(str = '') {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Recursively strips MongoDB operators ($-prefixed keys and dotted keys)
 * and rejects prototype pollution keys (__proto__, constructor, prototype).
 */
function sanitizeObject(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  }
  const clean = {};
  for (const [key, value] of Object.entries(obj)) {
    if (
      key.startsWith('$') ||
      key.includes('.') ||
      key === '__proto__' ||
      key === 'constructor' ||
      key === 'prototype'
    ) {
      continue;
    }
    clean[key] = sanitizeObject(value);
  }
  return clean;
}

/**
 * Express middleware to sanitize query, params, and body against
 * NoSQL injection, prototype pollution, and HTTP Parameter Pollution (HPP).
 */
export function sanitizeRequest(req, res, next) {
  if (req.query && typeof req.query === 'object') {
    const cleanQuery = {};
    for (const [key, value] of Object.entries(req.query)) {
      if (key.startsWith('$') || key.includes('.')) continue;
      // Prevent HTTP Parameter Pollution by taking only string scalar values
      const scalar = Array.isArray(value) ? value[0] : value;
      if (typeof scalar === 'string') {
        cleanQuery[key] = scalar.slice(0, 120).trim();
      }
    }
    req.query = cleanQuery;
  }

  if (req.params && typeof req.params === 'object') {
    for (const [key, value] of Object.entries(req.params)) {
      if (typeof value === 'string') {
        req.params[key] = value.slice(0, 100).trim();
      }
    }
  }

  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body);
  }

  next();
}

/**
 * Strict rate limiter for state-mutating copy endpoint to prevent abuse.
 */
export const copyRateLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 60, // max 60 copy increments per 5 mins per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Rate limit exceeded for copy tracking. Please wait a moment.',
  },
});
