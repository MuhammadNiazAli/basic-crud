import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const accessToken = req.cookies.get("token")?.value ?? null;
  const refreshToken = req.cookies.get("refreshToken")?.value ?? null;
  const pathname = req.nextUrl.pathname;

  const protectedRoutes = ["/", "/dashboard", "/profile"];
  const isProtected = protectedRoutes.some(
    (path) => pathname === path || pathname.startsWith(path + "/")
  );

const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];

  const isAuth = authRoutes.includes(pathname);

  if (isProtected && !accessToken && !refreshToken) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (isAuth && (accessToken || refreshToken)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
    "/profile/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ],
};

