import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "www.reunionglobal.in";

/**
 * Canonical host + HTTPS for production only (TEC-01 / TEC-02).
 * Never redirect localhost / 127.0.0.1 / LAN IPs — that broke `npm run dev`.
 */
export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();

  const isProductionHost =
    host === "reunionglobal.in" || host === "www.reunionglobal.in";

  if (!isProductionHost) {
    return NextResponse.next();
  }

  const proto = (request.headers.get("x-forwarded-proto") || "").toLowerCase();
  const needsHttps = proto === "http";
  const needsWww = host === "reunionglobal.in";

  if (needsHttps || needsWww) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = CANONICAL_HOST;
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp4|webm)$).*)",
  ],
};
