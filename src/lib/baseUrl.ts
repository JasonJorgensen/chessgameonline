/**
 * Resolves the public base URL for invite links so multiplayer works across devices.
 *
 * Priority:
 * 1. SITE_URL – explicit override (e.g. http://192.168.1.105:3000 for same-WiFi)
 * 2. VERCEL_URL – set by Vercel in production (https://your-app.vercel.app)
 * 3. request.url – fallback (works when deployed or when client uses correct URL)
 */
export function getBaseUrl(request: Request): string {
  const siteUrl = process.env.SITE_URL?.trim();
  if (siteUrl) {
    return siteUrl.replace(/\/$/, "");
  }
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl}`;
  }
  return new URL(request.url).origin;
}

export function isLocalhostUrl(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return host === "localhost" || host === "127.0.0.1";
  } catch {
    return false;
  }
}
