const ALLOWED_ORIGIN_PATTERNS = [
  /^https:\/\/(.*\.)?worldmonitor\.app$/,
  /^https:\/\/.*-elie-habib-projects\.vercel\.app$/,
  /^https:\/\/worldmonitor.*\.vercel\.app$/,
  /^http:\/\/localhost(:\d+)?$/,
];

function getExtraAllowedOrigins() {
  const raw = process.env.CORS_ALLOWED_ORIGINS || '';
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function getExtraAllowedOriginSuffixes() {
  const raw = process.env.CORS_ALLOWED_ORIGIN_SUFFIXES || '';
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function isAllowedOrigin(origin) {
  if (!origin) return false;

  const extras = getExtraAllowedOrigins();
  if (extras.includes(origin)) return true;

  const suffixes = getExtraAllowedOriginSuffixes();
  if (suffixes.length) {
    try {
      const { hostname } = new URL(origin);
      if (hostname && suffixes.some((suffix) => hostname.endsWith(suffix))) return true;
    } catch {
      // ignore invalid origin
    }
  }

  return ALLOWED_ORIGIN_PATTERNS.some((pattern) => pattern.test(origin));
}

export function getCorsHeaders(req, methods = 'GET, OPTIONS') {
  const origin = req.headers.get('origin') || '';
  const allowOrigin = isAllowedOrigin(origin) ? origin : 'https://worldmonitor.app';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': methods,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

export function isDisallowedOrigin(req) {
  const origin = req.headers.get('origin');
  if (!origin) return false;
  return !isAllowedOrigin(origin);
}
