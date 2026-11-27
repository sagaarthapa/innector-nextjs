import { NextResponse, type NextRequest } from "next/server";

/* Redirects the case-variant "/About" to the canonical "/about".
   This can't be a next.config redirect: those match case-insensitively, so "/about" matched too and looped forever.
   The exact (case-sensitive) string check below is what prevents that loop. */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/About") {
    const url = request.nextUrl.clone();
    url.pathname = "/about";
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/About"] };
