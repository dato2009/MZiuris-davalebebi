import { createHmac, timingSafeEqual } from 'node:crypto';

import { getJwtSecret } from '../config.js';

const TOKEN_LIFETIME_SECONDS = 60 * 60;

function encodeJson(value) {
    return Buffer.from(JSON.stringify(value)).toString('base64url');
}

export function createAuthToken(user) {
    const issuedAt = Math.floor(Date.now() / 1000);
    const header = encodeJson({ alg: 'HS256', typ: 'JWT' });
    const payload = encodeJson({
        sub: String(user.id),
        id: user.id,
        username: user.username,
        iat: issuedAt,
        exp: issuedAt + TOKEN_LIFETIME_SECONDS,
    });
    const signingInput = `${header}.${payload}`;
    const signature = createHmac('sha256', getJwtSecret())
        .update(signingInput)
        .digest('base64url');

    return `${signingInput}.${signature}`;
}

export function verifyAuthToken(token) {
    if (typeof token !== 'string' || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) {
        throw new Error('Invalid token');
    }

    const [encodedHeader, encodedPayload, encodedSignature] = token.split('.');
    const signingInput = `${encodedHeader}.${encodedPayload}`;
    const expectedSignature = createHmac('sha256', getJwtSecret())
        .update(signingInput)
        .digest();
    const providedSignature = Buffer.from(encodedSignature, 'base64url');

    if (
        providedSignature.length !== expectedSignature.length ||
        !timingSafeEqual(providedSignature, expectedSignature)
    ) {
        throw new Error('Invalid token');
    }

    const header = JSON.parse(Buffer.from(encodedHeader, 'base64url').toString('utf8'));
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));

    if (
        header.alg !== 'HS256' ||
        header.typ !== 'JWT' ||
        typeof payload.sub !== 'string' ||
        !/^[1-9]\d*$/.test(payload.sub) ||
        !Number.isSafeInteger(payload.id) ||
        payload.id !== Number(payload.sub) ||
        typeof payload.username !== 'string' ||
        !Number.isFinite(payload.exp) ||
        payload.exp <= Math.floor(Date.now() / 1000)
    ) {
        throw new Error('Invalid token');
    }

    return { id: payload.id, username: payload.username };
}
