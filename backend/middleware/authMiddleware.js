import { verifyAuthToken } from '../utils/jwt.js';

export function requireAuth(req, res, next) {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ error: 'Authentication required' });
    }

    try {
        req.user = verifyAuthToken(token);
        return next();
    } catch {
        return res.status(401).json({ error: 'Invalid token' });
    }
}
