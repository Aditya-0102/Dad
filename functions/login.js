
import { createSession } from "./_session.js";

export async function onRequestPost({ request, env }) {
    if (
        typeof env.SITE_PASSWORD !== "string" ||
        env.SITE_PASSWORD.length === 0 ||
        typeof env.SESSION_SECRET !== "string" ||
        env.SESSION_SECRET.length < 32
    ) {
        return new Response("Login is not configured.", { status: 500 });
    }

    const form = await request.formData();
    const password = form.get("password");

    if (typeof password !== "string" || password !== env.SITE_PASSWORD) {
        const response = Response.redirect(
            new URL("/login.html?error=1", request.url),
            303
        );
        response.headers.set("Cache-Control", "no-store");
        return response;
    }

    const maxAge = 7 * 24 * 60 * 60;
    const expiresAt = String(Date.now() + maxAge * 1000);
    const session = await createSession(expiresAt, env.SESSION_SECRET);

    return new Response(null, {
        status: 303,
        headers: {
            "Location": new URL("/", request.url).toString(),
            "Cache-Control": "no-store",
            "Set-Cookie": `__Host-dad_session=${session}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`
        }
    });
}
