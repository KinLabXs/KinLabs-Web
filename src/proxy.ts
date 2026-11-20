import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale } from "@/i18n/config";

// Only "/" lands here: send visitors to their language, Spanish by default.
export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept-language") ?? "";
  const lang = /^en\b/i.test(accept) ? "en" : defaultLocale;
  return NextResponse.redirect(new URL(`/${lang}`, request.url));
}

export const config = { matcher: ["/"] };
