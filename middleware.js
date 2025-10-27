import { NextResponse } from 'next/server';

export async function middleware(request) {
  const cookie = request.cookies.get('auth_token');
  const pathname = request.nextUrl.pathname;

  // You can still add checks for other protected routes here if you have any
  // e.g., if (pathname.startsWith('/profile') && !cookie) { ... }

  // Prevent logged-in users from accessing login/signup pages
  if ((pathname === '/login' || pathname === '/signup') && cookie) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Matcher for the routes you want the middleware to run on
  matcher: ['/', '/login', '/signup'],
};
