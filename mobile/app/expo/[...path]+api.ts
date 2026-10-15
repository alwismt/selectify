import { proxyToGo } from '@/server/proxyToGo';

type RouteContext =
  | { path?: string | string[] }
  | { params?: { path?: string | string[] } };

function resolvePath(context: RouteContext): string | string[] | undefined {
  if ('params' in context && context.params) {
    return context.params.path;
  }
  if ('path' in context) {
    return context.path;
  }
  return undefined;
}

/**
 * Public mobile API: `/expo/*` → Go `/api/v1/*`
 * Examples:
 *   GET  /expo/products   → GET  /api/v1/products
 *   POST /expo/cart/items → POST /api/v1/cart/items
 */
export async function GET(request: Request, context: RouteContext) {
  return proxyToGo(request, resolvePath(context));
}

export async function POST(request: Request, context: RouteContext) {
  return proxyToGo(request, resolvePath(context));
}

export async function PUT(request: Request, context: RouteContext) {
  return proxyToGo(request, resolvePath(context));
}

export async function PATCH(request: Request, context: RouteContext) {
  return proxyToGo(request, resolvePath(context));
}

export async function DELETE(request: Request, context: RouteContext) {
  return proxyToGo(request, resolvePath(context));
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, Cookie',
    },
  });
}
