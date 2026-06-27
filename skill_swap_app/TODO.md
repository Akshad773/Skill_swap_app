# SkillSwap auth replacement - TODO

- [ ] Implement backend JWT server (`server.js`), add `/auth/register`, `/auth/login`, `/auth/me`, and ensure `users` table in `db.json`.
- [ ] Update `package.json` scripts to run the new server instead of raw `json-server`.
- [ ] Update frontend `AuthContext.jsx` to support register/login/logout and store JWT + user.
- [ ] Add `RequireAuth.jsx` and protect selected routes in `AppRouter.jsx`.
- [ ] Add `LoginPage.jsx` and `RegisterPage.jsx` and wire routes.
- [ ] Update `Navbar.jsx` to display authenticated user (no `mockData.currentUser`) and use `auth.logout()`.
- [ ] Update `src/api/client.js` to attach `Authorization: Bearer <token>` automatically.
- [ ] Update `db.json` to include `users: []`.
- [ ] Run `npm run dev:full` and manually verify auth flow + protected routing.

