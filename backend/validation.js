/**
 * Minimal schema validation for the required log object.
 * Fields required: level, message, resourceId, timestamp, traceId, spanId, commit, metadata (object)
 * level must be one of: error, warn, info, debug
 *
 * Returns { valid: boolean, errors: [] }
 */

const validLevels = new Set(['error', 'warn', 'info', 'debug']);

function isISODateString(s) {
  if (typeof s !== 'string') return false;
  const d = new Date(s);
  return !Number.isNaN(d.getTime()) && s.includes('T'); // crude check that it's ISO-like
}

function validateLog(obj) {
  const errors = [];

  if (!obj || typeof obj !== 'object') {
    errors.push('body must be a JSON object');
    return { valid: false, errors };
  }

  if (!obj.level || typeof obj.level !== 'string' || !validLevels.has(obj.level)) {
    errors.push(`level is required and must be one of ${Array.from(validLevels).join(', ')}`);
  }

  if (!obj.message || typeof obj.message !== 'string') {
    errors.push('message is required and must be a string');
  }

  if (!obj.resourceId || typeof obj.resourceId !== 'string') {
    errors.push('resourceId is required and must be a string');
  }

  if (!obj.timestamp || !isISODateString(obj.timestamp)) {
    errors.push('timestamp is required and must be an ISO 8601 string');
  }

  if (!obj.traceId || typeof obj.traceId !== 'string') {
    errors.push('traceId is required and must be a string');
  }

  if (!obj.spanId || typeof obj.spanId !== 'string') {
    errors.push('spanId is required and must be a string');
  }

  if (!obj.commit || typeof obj.commit !== 'string') {
    errors.push('commit is required and must be a string');
  }

  if (typeof obj.metadata !== 'object' || obj.metadata === null || Array.isArray(obj.metadata)) {
    errors.push('metadata is required and must be an object');
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { validateLog };
