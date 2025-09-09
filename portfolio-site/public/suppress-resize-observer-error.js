// Suppress ResizeObserver loop errors globally
// This script runs before React and patches the browser's error handling

(function () {
    "use strict";

    // Store original functions
    const originalConsoleError = console.error;
    const originalWindowError = window.onerror;

    // Override console.error to filter ResizeObserver errors
    console.error = function (...args) {
        const message = args[0];

        if (typeof message === "string" && message.includes("ResizeObserver loop completed with undelivered notifications")) {
            // Silently ignore ResizeObserver loop errors
            return;
        }

        // Call original console.error for other errors
        return originalConsoleError.apply(console, args);
    };

    // Override window.onerror
    window.onerror = function (message, source, lineno, colno, error) {
        if (typeof message === "string" && message.includes("ResizeObserver loop completed with undelivered notifications")) {
            // Silently ignore ResizeObserver loop errors
            return true;
        }

        // Call original error handler for other errors
        if (originalWindowError) {
            return originalWindowError.call(this, message, source, lineno, colno, error);
        }

        return false;
    };

    // Handle error events
    window.addEventListener(
        "error",
        function (event) {
            if (event.error && event.error.message && event.error.message.includes("ResizeObserver loop completed with undelivered notifications")) {
                event.preventDefault();
                event.stopImmediatePropagation();
                return false;
            }
        },
        true
    );

    // Handle unhandled promise rejections
    window.addEventListener(
        "unhandledrejection",
        function (event) {
            if (event.reason && event.reason.message && event.reason.message.includes("ResizeObserver loop completed with undelivered notifications")) {
                event.preventDefault();
                return false;
            }
        },
        true
    );

    console.log("ResizeObserver error suppression initialized");
})();
