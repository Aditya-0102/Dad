const encoder = new TextEncoder();

async function getKey(secret) {
    return crypto.subtle.importKey(
        "raw",
        encoder.encode(secret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign", "verify"]
    );
}

export async function createSession(expiry, secret) {
    const key = await getKey(secret);
    const signature = new Uint8Array(
        await crypto.subtle.sign("HMAC", key, encoder.encode(expiry))
    );
    const signatureHex = Array.from(signature, byte =>
        byte.toString(16).padStart(2, "0")
    ).join("");

    return `${expiry}.${signatureHex}`;
}

export async function verifySession(value, secret) {
    const parts = value.split(".");
    if (parts.length !== 2) {
        return false;
    }

    const [expiry, signatureHex] = parts;
    if (!/^\d+$/.test(expiry) || !/^[\da-f]{64}$/i.test(signatureHex)) {
        return false;
    }

    const expiryNumber = Number(expiry);
    if (!Number.isSafeInteger(expiryNumber) || expiryNumber <= Date.now()) {
        return false;
    }

    const signature = new Uint8Array(
        signatureHex.match(/.{2}/g).map(byte => parseInt(byte, 16))
    );
    const key = await getKey(secret);

    return crypto.subtle.verify(
        "HMAC",
        key,
        signature,
        encoder.encode(expiry)
    );
}
