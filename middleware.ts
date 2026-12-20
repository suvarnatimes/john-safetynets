import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const proto = request.headers.get('x-forwarded-proto');

  // Redirect non-www domain (e.g. johnbalconysafetynets.com) to www
  if (host === 'johnbalconysafetynets.com') {
    const url = request.nextUrl.clone();
    url.host = 'www.johnbalconysafetynets.com';
    url.protocol = 'https:';
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  // Redirect http to https for www domain in production
  if (proto === 'http' && host === 'www.johnbalconysafetynets.com') {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico|sitemap\\.xml|robots\\.txt|llms\\.txt|llms-full\\.txt|.*\\.(?:jpg|jpeg|png|webp|avif|svg|ico)$).*)',
  ],
};
