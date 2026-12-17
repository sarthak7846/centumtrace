import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const frontendUrl = request.nextUrl.origin;

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=oauth_failed", frontendUrl),
    );
  }

  try {
    const response = await fetch(
      `${process.env.OBSERVE_API_URL}/auth/oauth/exchange`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return NextResponse.redirect(
        new URL("/login?error=oauth_failed", frontendUrl),
      );
    }

    const data = await response.json();
    const accessToken = data.access_token;

    if (!accessToken) {
      return NextResponse.redirect(
        new URL("/login?error=oauth_failed", frontendUrl),
      );
    }

    const redirectResponse = NextResponse.redirect(
      new URL("/dashboard", frontendUrl),
    );

    redirectResponse.cookies.set("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return redirectResponse;
  } catch (error) {
    console.log(error);
    return NextResponse.redirect(
      new URL("/login?error=oauth_failed", frontendUrl),
    );
  }
}
