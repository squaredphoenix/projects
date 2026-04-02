// jest.config.js (Update this file)

const nextJest = require("next/jest");

const createJestConfig = nextJest({
    dir: "./",
});

const customJestConfig = {
    moduleDirectories: ["node_modules", "<rootDir>/src"],
    testEnvironment: "jest-environment-jsdom",
    setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
    testPathIgnorePatterns: ["/node_modules/", "/.next/"],
    testMatch: ["**/?(*.)+(spec|test).[jt]s?(x)", "<rootDir>/src/tests/**/*.tests.js"],

    // 💡 CRITICAL FIX: Tell Jest to transform (not ignore) the Firebase modules.
    // This resolves issues with packages that use ES Module syntax in node_modules.
    transformIgnorePatterns: ["/node_modules/(?!(firebase|@firebase)/)"],
};

module.exports = createJestConfig(customJestConfig);
