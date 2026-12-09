
import { verifySession } from "./_session.js";

export async function onRequest(context) {
    const path = new URL(context.request.url).pathname;

    if (
        path === "/login.html" ||
        (path === "/login" && context.request.method === "GET") ||
        (path === "/api/login" && context.request.method === "POST")
    ) {
        return context.next();
    }

    if (typeof context.env.SESSION_SECRET !== "string") {
        return new Response("Missing the SESSION_SECRET production secret.", {
            status: 500
        });
    }

    if (context.env.SESSION_SECRET.length < 32) {
        return new Response("SESSION_SECRET must be at least 32 characters.", {
            status: 500
        });
    }

    const cookieHeader = context.request.headers.get("Cookie") || "";
    const sessionCookie = cookieHeader
        .split(";")
        .map(cookie => cookie.trim())
        .find(cookie => cookie.startsWith("__Host-dad_session="))
        ?.slice("__Host-dad_session=".length);

    if (
        sessionCookie &&
        await verifySession(sessionCookie, context.env.SESSION_SECRET)
    ) {
        return context.next();
    }

    return Response.redirect(
        new URL("/login.html", context.request.url),
        302
    );
}
