import { NextRequest, NextResponse } from "next/server";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { firebaseProjectId } from "@/lib/firebase-config";

const FIREBASE_TOKEN_COOKIE = "siwes-auth";
const firebaseJwks = createRemoteJWKSet(
  new URL(
    "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"
  )
);

async function verifyFirebaseToken(token: string) {
  const issuer = `https://securetoken.google.com/${firebaseProjectId}`;

  return jwtVerify(token, firebaseJwks, {
    issuer,
    audience: firebaseProjectId,
  });
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(FIREBASE_TOKEN_COOKIE)?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  try {
    await verifyFirebaseToken(token);
    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(new URL("/", request.url));
    response.cookies.set(FIREBASE_TOKEN_COOKIE, "", {
      path: "/",
      maxAge: 0,
    });
    return response;
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*"],
};
