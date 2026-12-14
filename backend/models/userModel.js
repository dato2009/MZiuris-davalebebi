
import db from '../database.js';

export function findUserByUsername(username) {
    return db.prepare(
        'SELECT * FROM users WHERE username = ?'
    ).get(username);
}
