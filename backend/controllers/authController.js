
import { scryptSync, timingSafeEqual } from 'node:crypto';
import { findUserByUsername } from '../models/userModel.js';
import { createAuthToken } from '../utils/jwt.js';

export function signIn(req, res) {
    const { username, password } = req.body ?? {};

    if (
        typeof username !== 'string' ||
        !username.trim() ||
        username.length > 128 ||
        typeof password !== 'string' ||
        !password ||
        password.length > 1024
    ) {
        return res.status(400).json({
            error: 'Invalid credentials'
        });
    }

    const user = findUserByUsername(username.trim());

    if (
        !user ||
        !timingSafeEqual(
            scryptSync(password, user.salt, 64),
            Buffer.from(user.password_hash, 'hex')
        )
    ) {
        return res.status(401).json({
            success: false,
            error: 'Incorrect username or password'
        });
    }

    const safeUser = {
        id: user.id,
        username: user.username
    };

    return res.status(200).json({
        success: true,
        token: createAuthToken(safeUser),
        user: safeUser
    });
}
