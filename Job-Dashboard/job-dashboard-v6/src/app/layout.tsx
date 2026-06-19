// src/app/layout.tsx
"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import AddJobModal from "@/components/jobs/AddJobModal";
import { JobDataSchema } from "@/types/jobs";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@/styles/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const modalDomId = "systemAddJobModal";
  const [editingJob, setEditingJob] = useState<JobDataSchema | null>(null);

  useEffect(() => {
    // Shared core function to programmatically open the Bootstrap modal via JavaScript
    const openModalInstance = () => {
      const bootstrap = require("bootstrap/dist/js/bootstrap.bundle.min.js");
      const modalElement = document.getElementById(modalDomId);
      if (modalElement) {
        const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
        modalInstance.show();
      }
    };

    // Trigger 1: Handle opening the form for a NEW job (blank state)
    const handleCreateTrigger = () => {
      setEditingJob(null); // Explicitly clear state to ensure fields are blank
      openModalInstance();
    };

    // Trigger 2: Handle opening the form to EDIT an existing job (pre-filled state)
    const handleEditTrigger = (event: Event) => {
      const targetJobData = (event as CustomEvent).detail as JobDataSchema;
      setEditingJob(targetJobData);
      openModalInstance();
    };

    window.addEventListener("open-job-creator", handleCreateTrigger);
    window.addEventListener("open-job-editor", handleEditTrigger);

    return () => {
      window.removeEventListener("open-job-creator", handleCreateTrigger);
      window.removeEventListener("open-job-editor", handleEditTrigger);
    };
  }, []);

  return (
    <html lang="en">
      <body
        style={{
          backgroundColor: "var(--bg-main)",
          color: "var(--text-main)",
          minHeight: "100vh",
        }}
      >
        <div className="d-flex">
          <Sidebar />
          <main className="w-100 container-fluid">{children}</main>
        </div>

        {/* Central Modal Node */}
        <AddJobModal
          modalId={modalDomId}
          jobToEdit={editingJob}
          onCloseCleanup={() => setEditingJob(null)}
        />
      </body>
    </html>
  );
}
