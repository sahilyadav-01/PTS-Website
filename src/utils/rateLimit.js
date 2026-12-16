const STORAGE_KEY = 'pts_ticket_submissions_v1';
const COOLDOWN_MS = 30 * 1000; // 30 seconds between submissions
const WINDOW_MS = 15 * 60 * 1000; // 15-minute rolling window
const MAX_IN_WINDOW = 3; // Max 3 submissions per 15 minutes

function getRecentTimestamps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const cutoff = Date.now() - WINDOW_MS;
    return parsed.filter((ts) => typeof ts === 'number' && ts > cutoff);
  } catch {
    return [];
  }
}

/**
 * Check whether the user is allowed to submit/send another ticket email.
 */
export function checkRateLimit() {
  const now = Date.now();
  const timestamps = getRecentTimestamps();

  if (timestamps.length > 0) {
    const last = timestamps[timestamps.length - 1];
    const elapsed = now - last;
    if (elapsed < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
      return {
        allowed: false,
        retryAfterSeconds: waitSec,
        remaining: Math.max(0, MAX_IN_WINDOW - timestamps.length),
        reason: `Please wait ${waitSec}s before sending another request.`,
      };
    }
  }

  if (timestamps.length >= MAX_IN_WINDOW) {
    const oldest = timestamps[0];
    const waitSec = Math.ceil((oldest + WINDOW_MS - now) / 1000);
    const waitMin = Math.ceil(waitSec / 60);
    return {
      allowed: false,
      retryAfterSeconds: waitSec,
      remaining: 0,
      reason: `Rate limit reached (${MAX_IN_WINDOW} requests per 15 min). Please try again in ~${waitMin} min or use WhatsApp.`,
    };
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: MAX_IN_WINDOW - timestamps.length,
    reason: '',
  };
}

/**
 * Record a successful ticket/email submission timestamp.
 */
export function recordSubmission() {
  try {
    const timestamps = getRecentTimestamps();
    timestamps.push(Date.now());
    localStorage.setItem(STORAGE_KEY, JSON.stringify(timestamps));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
