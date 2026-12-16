const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const COOLDOWN_MS = 20 * 1000; // 20 seconds
const MAX_REQUESTS_PER_WINDOW = 5;

// Best-effort in-memory store per warm serverless instance
const ipHits = new Map();

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkServerRateLimit(ip) {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) || []).filter((ts) => ts > cutoff);

  if (recent.length > 0) {
    const elapsed = now - recent[recent.length - 1];
    if (elapsed < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
      return { allowed: false, waitSec, reason: `Please wait ${waitSec}s before sending another email.` };
    }
  }

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const waitSec = Math.ceil((recent[0] + RATE_LIMIT_WINDOW_MS - now) / 1000);
    return {
      allowed: false,
      waitSec,
      reason: 'Too many requests from this IP. Please try again later or use WhatsApp.',
    };
  }

  recent.push(now);
  ipHits.set(ip, recent);

  // Prevent unbounded memory growth on long-lived warm instances
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      if (timestamps.length === 0 || timestamps[timestamps.length - 1] <= cutoff) {
        ipHits.delete(key);
      }
    }
  }

  return { allowed: true };
}

function cleanStr(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = {};
  if (req.body && typeof req.body === 'object') {
    body = req.body;
  } else if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }
  }

  // Honeypot trap: silently succeed for bots without sending email
  if (cleanStr(body._honey, 100)) {
    return res.status(200).json({ success: true });
  }

  const ip = getClientIp(req);
  const limit = checkServerRateLimit(ip);
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.waitSec || 30));
    return res.status(429).json({ error: limit.reason });
  }

  const ticketId = cleanStr(body.ticketId, 32);
  const client = cleanStr(body.client, 160);
  const email = cleanStr(body.email, 120);
  const phone = cleanStr(body.phone, 32);
  const equipment = cleanStr(body.equipment, 160);
  const priority = cleanStr(body.priority, 80);
  const description = cleanStr(body.description, 2000);

  if (!client || !equipment) {
    return res.status(400).json({ error: 'Client and equipment fields are required.' });
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address format.' });
  }

  if (phone && !/^[0-9+\-\s()]{7,25}$/.test(phone)) {
    return res.status(400).json({ error: 'Invalid phone number format.' });
  }

  const subject = `[${ticketId || 'PTS Support'}] ${equipment}`;

  try {
    const upstream = await fetch('https://formsubmit.co/ajax/services@perfecttechsolutions.in', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://perfecttechsolutions.in',
        Referer: 'https://perfecttechsolutions.in/',
      },
      body: JSON.stringify({
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        'Ticket ID': ticketId || 'N/A',
        'Client / Organization': client,
        'Reply Email': email || 'Not provided',
        Phone: phone || 'Not provided',
        'Target Equipment': equipment,
        Priority: priority || 'STANDARD',
        'Fault Summary': description || 'No description provided',
      }),
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok || data.success === 'false' || data.success === false) {
      return res.status(502).json({ error: data.message || 'Upstream email service failed.' });
    }

    return res.status(200).json({ success: true });
  } catch {
    return res.status(502).json({ error: 'Unable to reach email service.' });
  }
}
