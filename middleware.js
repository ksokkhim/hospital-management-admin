import { NextResponse } from "next/server";


// export function middleware(request) {
//   // Let everything through - auth is handled client-side
//   return NextResponse.next();
// }

const PUBLIC_PATHS = ["/login", "/api/auth/login", "/api/auth/register"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Check both cookie names (httpOnly from proxy OR client-side set)
  const token =
    request.cookies.get("medcore_token")?.value ||
    request.cookies.get("medcore_auth")?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
