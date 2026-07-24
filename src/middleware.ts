import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_ROUTES = ['/login', '/registro', '/recuperar-contrasena'];
const DEFAULT_AUTHENTICATED_ROUTE = '/inicio';
const DEFAULT_UNAUTHENTICATED_ROUTE = '/login';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('pilsa_token')?.value;
  const { pathname } = request.nextUrl;

  const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));

  // Root redirect
  if (pathname === '/') {
    return NextResponse.redirect(
      new URL(token ? DEFAULT_AUTHENTICATED_ROUTE : DEFAULT_UNAUTHENTICATED_ROUTE, request.url)
    );
  }

  // Redirect authenticated users away from auth pages
  if (isPublicRoute && token) {
    return NextResponse.redirect(new URL(DEFAULT_AUTHENTICATED_ROUTE, request.url));
  }

  // Redirect unauthenticated users to login
  if (!isPublicRoute && !token) {
    return NextResponse.redirect(new URL(DEFAULT_UNAUTHENTICATED_ROUTE, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
