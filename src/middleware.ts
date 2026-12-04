import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
} from '@/lib/auth/sessionCookies';

const PUBLIC_ROUTES = new Set([
  '/',
  '/login',
  '/registro',
  '/privacidad',
  '/terminos',
]);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // No interceptar rutas de API ni BFF
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  const hasAccessToken = Boolean(request.cookies.get(ACCESS_TOKEN_COOKIE)?.value);
  const hasRefreshToken = Boolean(request.cookies.get(REFRESH_TOKEN_COOKIE)?.value);
  const hasSession = hasAccessToken || hasRefreshToken;

  const isPublicRoute = PUBLIC_ROUTES.has(pathname);

  // 1. Si no hay sesión y quiere acceder a una ruta protegida -> /login
  if (!hasSession && !isPublicRoute) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirectTo', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Si ya tiene sesión activa y visita /login o /registro -> /inicio
  if (hasSession && (pathname === '/login' || pathname === '/registro')) {
    return NextResponse.redirect(new URL('/inicio', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|tapi/|icons/).*)',
  ],
};
