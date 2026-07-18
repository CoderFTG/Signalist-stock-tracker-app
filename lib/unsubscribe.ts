import { createHmac, timingSafeEqual } from "crypto";

// Secret used to sign unsubscribe tokens. Falls back to the better-auth secret.
const getSecret = () =>
    process.env.UNSUBSCRIBE_SECRET ||
    process.env.BETTER_AUTH_SECRET ||
    'signalist-dev-unsubscribe-secret';

// The public base URL used to build links inside emails.
const getBaseUrl = () =>
    (
        process.env.NEXT_PUBLIC_APP_URL ||
        process.env.BETTER_AUTH_URL ||
        'https://stock-market-dev.vercel.app'
    ).replace(/\/$/, '');

/**
 * Generate a signed, URL-safe token for unsubscribing a given email.
 * The token is an HMAC of the (lowercased) email so it cannot be forged
 * and does not require any server-side storage.
 */
export const generateUnsubscribeToken = (email: string): string => {
    const normalized = email.trim().toLowerCase();
    return createHmac('sha256', getSecret())
        .update(normalized)
        .digest('hex');
};

/**
 * Verify that a token matches the given email. Uses a constant-time
 * comparison to avoid timing attacks.
 */
export const verifyUnsubscribeToken = (email: string, token: string): boolean => {
    if (!email || !token) return false;
    try {
        const expected = generateUnsubscribeToken(email);
        const expectedBuf = Buffer.from(expected);
        const actualBuf = Buffer.from(token);
        if (expectedBuf.length !== actualBuf.length) return false;
        return timingSafeEqual(expectedBuf, actualBuf);
    } catch {
        return false;
    }
};

/**
 * Build a full unsubscribe URL (with email + signed token) for use in emails.
 */
export const buildUnsubscribeUrl = (email: string): string => {
    const token = generateUnsubscribeToken(email);
    const params = new URLSearchParams({ email, token });
    return `${getBaseUrl()}/unsubscribe?${params.toString()}`;
};
