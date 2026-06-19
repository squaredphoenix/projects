// src/components/layout/BootstrapClient.tsx
"use client";

import { useEffect } from "react";

export default function BootstrapClient(): null {
  useEffect(() => {
    // This path is now covered by our declaration file
    import("bootstrap/dist/js/bootstrap.bundle.min.js")
      .then(() => {
        console.log("Bootstrap JS successfully initialized on the client.");
      })
      .catch((err: Error) => {
        console.error("Bootstrap JS failed to load:", err.message);
      });
  }, []);

  return null;
}
