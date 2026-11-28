module.exports = {
    testEnvironment: "node",
    testMatch: ["**/*.test.js", "**/*.test.jsx"],
    setupFilesAfterEnv: ["<rootDir>/jest.setup.cjs"],
    // Task 3 (React) needs a browser-like environment; the test file asks for it itself.
};
