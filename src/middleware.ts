import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getUserById } from './lib/data';

const COOKIE_NAME = 'reya_session';

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const userId = request.cookies.get(COOKIE_NAME)?.value;

    if (!userId) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    const user = getUserById(userId);

    if (!user || user.role !== 'admin') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
