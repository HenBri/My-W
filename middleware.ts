import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that require authentication
const protectedRoutes = ['/dashboard', '/garden'];
const publicRoutes = ['/login', '/'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if path is a protected route
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  
  // Get the auth token from cookies (Firebase Auth)
  // Note: This is a simplified check. In production, you'd validate the token
  const authToken = request.cookies.get('__session')?.value;
  
  // For now, we'll allow all requests to proceed since Firebase will handle auth on client
  // The actual auth protection happens in the client with useAuth hook and route components
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.svg).*)',
  ],
};
