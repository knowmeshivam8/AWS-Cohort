import { NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // The paths we want to protect
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // For portfolio demo purposes, we'll just allow the request to pass.
    return response;
  }

  return response;
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
