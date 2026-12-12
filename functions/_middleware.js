const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Content-Security-Policy': "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com; media-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://static.cloudflareinsights.com https://cdn.logr-in.com https://cdn.lr-ingest.io https://cdn.logrocket.io; style-src 'self' 'unsafe-inline'; connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://*.logr-in.com https://*.lr-ingest.io https://*.lr-ingest.com https://*.lr-in.com https://*.lr-in-prod.com https://*.lr-intake.com https://*.lrkt-in.com https://*.lgrckt-in.com https://*.logr-ingest.com https://*.intake-lr.com https://*.ingest-lr.com https://*.logrocket.io https://*.logrocket.com; worker-src 'self' blob:; child-src 'self' blob:; upgrade-insecure-requests",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
};

export async function onRequest(context) {
  const response = await context.next();
  const headers = new Headers(response.headers);

  Object.entries(SECURITY_HEADERS).forEach(([name, value]) => {
    headers.set(name, value);
  });

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
