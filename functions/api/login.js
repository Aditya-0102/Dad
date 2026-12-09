
import { createSession } from "../_session.js";

export async function onRequestPost({ request, env }) {
    if (typeof env.SITE_PASSWORD !== "string" || env.SITE_PASSWORD.length === 0) {
        return new Response("Missing the SITE_PASSWORD production secret.", {
            status: 500
        });
    }

    if (typeof env.SESSION_SECRET !== "string") {
        return new Response("Missing the SESSION_SECRET production secret.", {
            status: 500
        });
    }

    if (env.SESSION_SECRET.length < 32) {
        return new Response("SESSION_SECRET must be at least 32 characters.", {
            status: 500
        });
    }

    const form = await request.formData();
    const password = form.get("password");

    if (typeof password !== "string" || password !== env.SITE_PASSWORD) {
        return new Response(null, {
            status: 303,
            headers: {
                "Location": new URL("/login?error=1", request.url).toString(),
                "Cache-Control": "no-store"
            }
        });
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
