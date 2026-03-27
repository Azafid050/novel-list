import { NextResponse } from "next/server";
// import { getServerSession } from "next-auth"; // nanti kalau login GitHub fix

export async function middleware(req) {
  const url = req.nextUrl.clone();

  // sementara pakai dummy check
  const isLoggedIn = true; // ganti pakai session check nanti

  if (url.pathname.startsWith("/users/dashboard") && !isLoggedIn) {
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/users/dashboard/:path*"],
};
