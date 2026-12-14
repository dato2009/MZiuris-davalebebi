# SQLite backend
Use Node.js 24 LTS (or Node 22.13+). Run npm install in the project root.
Terminal 1: npm run backend
Terminal 2: npx expo start -c

The included backend/data.sqlite contains users and todos. Passwords are salted scrypt hashes. Demo login: admin / 1234. Copy `.env.example` to `.env` and set `JWT_SECRET` to a random secret with at least 32 characters. The backend loads the root `.env` regardless of the command's working directory; do not commit `.env` or deploy with the demo credentials. `POST /api/sign-in` is public and returns a one-hour JWT. `GET /api/todos`, `GET /api/todos/:id`, and `PATCH /api/todos/:id` require the JWT directly in the `Authorization` header and only return or modify todos owned by that user. Todo edits survive server restarts. Do not delete the database file. DB_PATH can override the database location with an existing compatible database.

For a physical phone use the same Wi-Fi; if automatic host fails, set `EXPO_PUBLIC_API_URL=http://YOUR_PC_LAN_IP:3000/api` in `.env` and restart Expo. The Expo app stores authentication in memory, so users sign in again after restarting. Allow Node through the private-network firewall if prompted.

Existing local Band form is unchanged; it is not hard-coded API data.
