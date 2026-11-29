# SQLite backend
Use Node.js 24 LTS (or Node 22.13+). Run npm install in the project root.
Terminal 1: npm run backend
Terminal 2: npx expo start -c

The included backend/data.sqlite contains users and todos. No seed arrays or credentials are hard-coded in the running API. Passwords are salted scrypt hashes. Demo login: admin / 1234. GET /api/todos, GET /api/todos/:id, PATCH /api/todos/:id and POST /api/sign-in use SQLite. Todo edits survive server restarts. Do not delete the database file. DB_PATH can override the database location with an existing compatible database.

For a physical phone use the same Wi-Fi; if automatic host fails, create .env with EXPO_PUBLIC_API_URL=http://YOUR_PC_LAN_IP:3000/api and restart Expo. Allow Node through the private-network firewall if prompted.

This is a classroom demo: the app guards navigation but API endpoints are not token-protected. Do not deploy publicly or use real passwords. Existing local Band form is unchanged; it is not hard-coded API data.
