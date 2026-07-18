import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export async function middleware(request: NextRequest) {
    const sessionCookie = getSessionCookie(request);

    if (!sessionCookie) {
        return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    return NextResponse.next();
}

export const config = {
    // Only guard the authenticated app routes. The landing page ("/"),
    // auth pages and static assets stay public.
    matcher: [
        '/dashboard/:path*',
        '/watchlist/:path*',
        '/stocks/:path*',
    ],
};
