# Sign In

This project copy includes an existing SQLite account:

- Username: `admin`
- Password: `1234`
- Sign Out: top-right of the Home screen
- `src/context/AuthContext.tsx` stores the authenticated user and JWT in memory
- `src/app/sign-in.tsx` is the sign-in screen
- `src/app/_layout.tsx` uses Expo Router `Stack.Protected` for navigation access
- The backend verifies JWTs on all todo routes and restricts todos to their owner

Set a secure `JWT_SECRET` in the root `.env` using `.env.example`, then run `npm run backend` and `npx expo start -c`. Authentication resets when the app restarts, so sign in again.
