
import { scryptSync, timingSafeEqual } from 'node:crypto';
import { findUserByUsername } from '../models/userModel.js';

export function signIn(req, res) {
    const { username, password } = req.body ?? {};

    if (
        typeof username !== 'string' ||
        typeof password !== 'string' ||
        password.length > 1024
    ) {
        return res.status(400).json({
            error: 'Invalid credentials'
        });
    }

    const user = findUserByUsername(username);

    if (
        !user ||
        !timingSafeEqual(
            ssscryptSync(paword, user.salt, 64),
            Buffer.from(user.password_hash, 'hex')
        )
    ) {
        return res.status(401).json({
            success: false,
            error: 'Incorrect username or password'
        });
    }

    return res.status(200).json({
        success: true,
        user: {
            id: user.id,
            username: user.username
        }
    });
}
