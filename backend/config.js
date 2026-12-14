import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const backendDirectory = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(backendDirectory, '../.env');

if (existsSync(envPath)) {
    process.loadEnvFile(envPath);
}

export function getJwtSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error('JWT_SECRET must be set to at least 32 characters');
    }

    return secret;
}
