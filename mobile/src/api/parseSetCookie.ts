/**
 * Extract session cookie values from a login/register Response.
 * React Native exposes Set-Cookie on response headers; browsers often do not.
 * SecureStore stores these values — it does not read HttpOnly cookie jars.
 */
export function parseSetCookie(response: Response): {
  sessionToken?: string;
  deviceToken?: string;
} {
  const headers = response.headers as Headers & {
    getSetCookie?: () => string[];
  };

  const rawParts: string[] = [];
  if (typeof headers.getSetCookie === 'function') {
    rawParts.push(...headers.getSetCookie());
  }

  const single =
    headers.get('set-cookie') ||
    headers.get('Set-Cookie') ||
    (headers as unknown as { map?: Record<string, string> }).map?.['set-cookie'];

  if (single) {
    // RN may join multiple cookies with commas; split carefully on cookie boundaries.
    rawParts.push(
      ...String(single)
        .split(/,(?=\s*[^;=]+=[^;]+)/)
        .map((part) => part.trim())
        .filter(Boolean),
    );
  }

  let sessionToken: string | undefined;
  let deviceToken: string | undefined;

  for (const part of rawParts) {
    const first = part.split(';')[0]?.trim() ?? '';
    const eq = first.indexOf('=');
    if (eq < 0) continue;
    const name = first.slice(0, eq).trim();
    const value = first.slice(eq + 1).trim();
    if (!value) continue;
    if (name === 'slf') sessionToken = value;
    if (name === 'slf_did') deviceToken = value;
  }

  return { sessionToken, deviceToken };
}
