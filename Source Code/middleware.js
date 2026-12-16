
import { NextResponse } from "next/server";

export function middleware(request) {
    const token = request.cookies.get("token")?.value;

    const protectedRoutes = [
        "/dashboard",
        "/expenses",
        "/contacts",
        "/groups",
        "/person",
        "/settlements",
        "/reminders",
    ];

    const isProtected = protectedRoutes.some((route) =>
        request.nextUrl.pathname.startsWith(route)
    );

    if (isProtected && !token) {
        return NextResponse.redirect(
            new URL("/sign-in", request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    ],
};
