# Task 6: Deployment and code quality (about 10 minutes)

This little project would break (or leak secrets) if you deployed it as it is.
Fix it so it is ready for **Render** (back end) and **Vercel** (front end).

Look at:
- `server/index.js`: the port, CORS, the database address, hard-coded secrets, what gets logged
- `server/.gitignore` and `server/.env.example`
- `server/package.json`: the start script Render will run
- `client/src/api.js` and `client/.env.example`
- `DEPLOY.md`: write short answers to the questions inside the file (in your own words)

Do not put any real secret or password in any file.

Check your work: `npm run test:6`
