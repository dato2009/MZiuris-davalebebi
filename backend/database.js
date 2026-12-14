import './config.js';

import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new DatabaseSync(
    process.env.DB_PATH || path.join(__dirname, 'data.sqlite')
);

db.exec('PRAGMA foreign_keys = ON');

export default db;
