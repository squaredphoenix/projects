// src/components/jobs/AddJobModal.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { JobDataSchema } from "@/types/jobs";

interface AddJobModalProps {
  modalId: string;
  jobToEdit?: JobDataSchema | null; // Optional job data payload
  onCloseCleanup?: () => void; // Clears active editing selection state on parent
}

export default function AddJobModal({
  modalId,
  jobToEdit = null,
  onCloseCleanup,
}: AddJobModalProps): React.JSX.Element {
  const router = useRouter();
  const isEditMode = !!jobToEdit;

  const [companyName, setCompanyName] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [salaryMin, setSalaryMin] = useState("80000");
  const [salaryMax, setSalaryMax] = useState("110000");
  const [location, setLocation] = useState("Remote, US");
  const [workMode, setWorkMode] = useState("remote");
  const [status, setStatus] = useState("applied");
  const [priority, setPriority] = useState("medium");
  const [tags, setTags] = useState("React, TypeScript");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync internal form values whenever the edit target updates
  useEffect(() => {
    if (jobToEdit !== null && jobToEdit !== undefined) {
      setCompanyName(jobToEdit.companyName);
      setRoleTitle(jobToEdit.roleTitle);
      setSalaryMin(jobToEdit.salaryRange.min.toString());
      setSalaryMax(jobToEdit.salaryRange.max.toString());
      setLocation(jobToEdit.location);
      setWorkMode(jobToEdit.workMode);
      setStatus(jobToEdit.status);
      setPriority(jobToEdit.priority);
      setTags(jobToEdit.tags.join(", "));
    } else {
      // Clear values when initializing a fresh blank creation log
      setCompanyName("");
      setRoleTitle("");
      setSalaryMin("80000");
      setSalaryMax("110000");
      setLocation("Remote, US");
      setWorkMode("remote");
      setStatus("applied");
      setPriority("medium");
      setTags("");
    }
  }, [jobToEdit]);

  const handleSubmitPipeline = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      id: jobToEdit?.id, // Sent only during edit sequences
      companyName,
      roleTitle,
      salaryMin,
      salaryMax,
      location,
      workMode,
      status,
      priority,
      tags,
    };

    try {
      // Intelligently fork downstream network pipelines based on context mode
      const response = await fetch("/api/jobs", {
        method: isEditMode ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("API Sync Failed");

      const responseResult = await response.json();
      if (responseResult.success) {
        router.refresh();

        if (typeof window !== "undefined") {
          const bootstrap = require("bootstrap/dist/js/bootstrap.bundle.min.js");
          const modalInstance = bootstrap.Modal.getInstance(
            document.getElementById(modalId),
          );
          if (modalInstance) modalInstance.hide();
        }
        if (onCloseCleanup) onCloseCleanup();
      }
    } catch (err) {
      console.error("Submission pipeline error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="modal fade"
      id={modalId}
      tabIndex={-1}
      aria-hidden="true"
      data-bs-backdrop="static"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div
          className="modal-content border border-secondary border-opacity-20"
          style={{ backgroundColor: "var(--bg-sidebar)" }}
        >
          <div className="modal-header border-bottom border-secondary border-opacity-10">
            <h6 className="modal-title text-white fw-bold d-flex align-items-center gap-2">
              <i
                className={`bi ${isEditMode ? "bi-pencil-square text-warning" : "bi-folder-plus text-primary"}`}
              ></i>
              {isEditMode
                ? "Modify Application Record"
                : "Initialize Application Record"}
            </h6>
            <button
              type="button"
              className="btn-close btn-close-white small"
              data-bs-dismiss="modal"
              onClick={onCloseCleanup}
            ></button>
          </div>

          <form onSubmit={handleSubmitPipeline}>
            <div className="modal-body d-flex flex-column gap-2.5">
              <div className="row g-2">
                <div className="col-12 col-sm-6">
                  <label
                    className="form-label text-muted font-monospace small mb-1"
                    style={{ fontSize: "0.65rem" }}
                  >
                    COMPANY NAME
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label
                    className="form-label text-muted font-monospace small mb-1"
                    style={{ fontSize: "0.65rem" }}
                  >
                    ROLE TITLE
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    required
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                  />
                </div>
              </div>

              <div className="row g-2">
                <div className="col-6">
                  <label
                    className="form-label text-muted font-monospace small mb-1"
                    style={{ fontSize: "0.65rem" }}
                  >
                    MIN SALARY ($)
                  </label>
                  <input
                    type="number"
                    className="form-control form-control-sm"
                    value={salaryMin}
                    onChange={(e) => setSalaryMin(e.target.value)}
                  />
                </div>
                <div className="col-6">
                  <label
                    className="form-label text-muted font-monospace small mb-1"
                    style={{ fontSize: "0.65rem" }}
                  >
                    MAX SALARY ($)
                  </label>
                  <input
                    type="number"
                    className="form-control form-control-sm"
                    value={salaryMax}
                    onChange={(e) => setSalaryMax(e.target.value)}
                  />
                </div>
              </div>

              <div className="row g-2">
                <div className="col-6">
                  <label
                    className="form-label text-muted font-monospace small mb-1"
                    style={{ fontSize: "0.65rem" }}
                  >
                    LOCATION
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <div className="col-6">
                  <label
                    className="form-label text-muted font-monospace small mb-1"
                    style={{ fontSize: "0.65rem" }}
                  >
                    WORK MODE
                  </label>
                  <select
                    className="form-select form-select-sm"
                    value={workMode}
                    onChange={(e) => setWorkMode(e.target.value)}
                  >
                    <option value="remote">remote</option>
                    <option value="hybrid">hybrid</option>
                    <option value="on-site">on-site</option>
                  </select>
                </div>
              </div>

              <div className="row g-2">
                <div className="col-6">
                  <label
                    className="form-label text-muted font-monospace small mb-1"
                    style={{ fontSize: "0.65rem" }}
                  >
                    LANE STATUS
                  </label>
                  <select
                    className="form-select form-select-sm"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="wishlist">Wishlist</option>
                    <option value="applied">Applied</option>
                    <option value="interviewing">Interviews</option>
                    <option value="offer">Offers</option>
                    <option value="rejected">Archive</option>
                  </select>
                </div>
                <div className="col-6">
                  <label
                    className="form-label text-muted font-monospace small mb-1"
                    style={{ fontSize: "0.65rem" }}
                  >
                    PRIORITY
                  </label>
                  <select
                    className="form-select form-select-sm"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    <option value="low">low</option>
                    <option value="medium">medium</option>
                    <option value="high">high</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="form-label text-muted font-monospace small mb-1"
                  style={{ fontSize: "0.65rem" }}
                >
                  TAGS
                </label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer border-top border-secondary border-opacity-10 py-2">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                data-bs-dismiss="modal"
                onClick={onCloseCleanup}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-sm px-3"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Syncing..."
                  : isEditMode
                    ? "Save Changes"
                    : "Commit Record"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
