/**
 * @jest-environment node
 */
const fs = require("fs");
const path = require("path");

const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");
const exists = (file) => fs.existsSync(path.join(__dirname, file));

describe("Task 6: deployment and code quality", () => {
    test("1. the server takes its port from the environment, with a fallback", () => {
        const code = read("server/index.js");
        expect(code).toMatch(/process\.env\.PORT/);
        expect(code).not.toMatch(/listen\(\s*\d+/);
    });

    test("2. CORS only allows the front end address from CLIENT_URL", () => {
        const code = read("server/index.js");
        expect(code).toMatch(/cors\(\s*\{[^}]*origin\s*:\s*process\.env\.CLIENT_URL/s);
    });

    test("3. the database address comes from MONGO_URI, not from the code", () => {
        const code = read("server/index.js");
        expect(code).toMatch(/process\.env\.MONGO_URI/);
        expect(code).not.toMatch(/mongodb(\+srv)?:\/\//);
    });

    test("4. no secret or password is typed into the code", () => {
        const code = read("server/index.js");
        expect(code).not.toMatch(/(secret|password|pass)\w*\s*[:=]\s*["'`]/i);
    });

    test("5. the code does not print passwords or secrets to the console", () => {
        const code = read("server/index.js");
        expect(code).not.toMatch(/console\.log\([^)]*(password|secret|MONGO_URI)/i);
    });

    test("6. .gitignore keeps .env and node_modules out of GitHub", () => {
        const lines = read("server/.gitignore").split(/\r?\n/).map((l) => l.trim());
        expect(lines).toContain(".env");
        expect(lines).toContain("node_modules");
    });

    test("7. server/.env.example lists the four variables with no real secrets", () => {
        expect(exists("server/.env.example")).toBe(true);
        const text = read("server/.env.example");
        ["PORT", "MONGO_URI", "CLIENT_URL", "JWT_SECRET"].forEach((key) => {
            expect(text).toMatch(new RegExp(`^${key}=`, "m"));
        });
        expect(text).not.toMatch(/mongodb(\+srv)?:\/\/[^:\s]+:[^@\s]+@/);
    });

    test("8. the server package.json has a start script that Render can run", () => {
        const pkg = JSON.parse(read("server/package.json"));
        expect(pkg.scripts.start).toBe("node index.js");
    });

    test("9. the client reads the API address from VITE_API_URL, not localhost", () => {
        const code = read("client/src/api.js");
        expect(code).toMatch(/import\.meta\.env\.VITE_API_URL/);
        expect(code).not.toMatch(/localhost/);
    });

    test("10. client/.env.example shows VITE_API_URL", () => {
        expect(exists("client/.env.example")).toBe(true);
        expect(read("client/.env.example")).toMatch(/^VITE_API_URL=/m);
    });

    test("11. DEPLOY.md explains both deployments", () => {
        expect(exists("DEPLOY.md")).toBe(true);
        const text = read("DEPLOY.md").toLowerCase();
        expect(text.split(/\s+/).length).toBeGreaterThan(80);
        ["render", "vercel", "build command", "start command", "environment variable"].forEach((word) => {
            expect(text).toContain(word);
        });
    });
});
