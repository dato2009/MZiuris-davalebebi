# Mock Sign In assignment

This copy is based on the project ZIP available in this chat, not a live clone of the latest GitHub branch.

- Username: `admin`
- Password: `1234`
- Sign Out: top-right of the Home screen
- `src/context/AuthContext.tsx` stores in-memory mock authentication state
- `src/app/sign-in.tsx` is the sign-in screen
- `src/app/_layout.tsx` uses Expo Router `Stack.Protected` to block unauthenticated access to the tabs (including nested Todo routes)
- The existing `(tabs)/todos/[id].tsx` dynamic route and UI remain unchanged

Run `npm install` and `npx expo start -c`. Authentication resets when the app restarts. This is a UI demo, not production security.
