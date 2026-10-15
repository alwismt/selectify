/**
 * Server-only: forward an Expo `/expo/*` request to the Go `/api/v1/*` API.
 * Do not import this from client components.
 */

const DEFAULT_UPSTREAM = 'http://localhost:3001/api/v1';

const HOP_BY_HOP = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailers',
  'transfer-encoding',
  'upgrade',
  'host',
  'content-length',
]);

function getUpstreamBase(): string {
  const raw = process.env.API_URL?.trim() || DEFAULT_UPSTREAM;
  return raw.replace(/\/$/, '');
}

function pathFromParams(path: string | string[] | undefined): string {
  if (path == null) return '';
  const parts = Array.isArray(path) ? path : [path];
  return parts.map((p) => p.replace(/^\/+|\/+$/g, '')).filter(Boolean).join('/');
}

export async function proxyToGo(
  request: Request,
  pathParam: string | string[] | undefined
): Promise<Response> {
  const suffix = pathFromParams(pathParam);
  const incoming = new URL(request.url);
  const targetUrl = `${getUpstreamBase()}/${suffix}${incoming.search}`;

  const headers = new Headers();
  request.headers.forEach((value, key) => {
    if (!HOP_BY_HOP.has(key.toLowerCase())) {
      headers.set(key, value);
    }
  });

  const init: RequestInit = {
    method: request.method,
    headers,
    redirect: 'manual',
  };

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = await request.arrayBuffer();
  }

  try {
    const upstream = await fetch(targetUrl, init);
    const responseHeaders = new Headers();
    upstream.headers.forEach((value, key) => {
      if (!HOP_BY_HOP.has(key.toLowerCase())) {
        responseHeaders.set(key, value);
      }
    });

    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Upstream request failed';
    return Response.json(
      { error: 'Bad gateway', message },
      { status: 502 }
    );
  }
}
