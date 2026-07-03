import { NextRequest, NextResponse } from 'next/server';
import { fetchAuthSession } from 'aws-amplify/auth/server';
import { runWithAmplifyServerContext } from '@/lib/amplify-server-utils';

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // The paths we want to protect
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    try {
      /*
      // In a real environment with Cognito configured, we would check the session:
      const session = await runWithAmplifyServerContext({
        nextServerContext: { request, response },
        operation: (contextSpec) => fetchAuthSession(contextSpec),
      });

      if (!session.tokens) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
      */
      
      // For demo purposes (since we don't have real Cognito tokens locally),
      // we'll just allow the request to pass. If you want to simulate a blocked route,
      // you could uncomment the redirect below.
      // return NextResponse.redirect(new URL('/login', request.url));
      
      return response;
    } catch (error) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
