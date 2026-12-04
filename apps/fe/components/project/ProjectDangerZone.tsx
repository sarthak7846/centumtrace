"use client";

import { deleteProject } from "@/services/api/projects";
import { useState, useTransition } from "react";

interface ProjectDangerZoneProps {
  projectId: string;
  projectName: string;
}

export default function ProjectDangerZone({
  projectId,
  projectName,
}: ProjectDangerZoneProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleDelete() {
    setError(null);

    startTransition(async () => {
      try {
        await deleteProject(projectId);
      } catch (err) {
        // Next.js redirect uses an internal redirect mechanism.
        // Do not swallow redirect errors.
        if (
          err &&
          typeof err === "object" &&
          "digest" in err &&
          typeof err.digest === "string" &&
          err.digest.startsWith("NEXT_REDIRECT")
        ) {
          throw err;
        }

        setError("Failed to delete project. Please try again.");
      }
    });
  }

  return (
    <>
      <section className="rounded-xl border border-red-500/20 p-6">
        <h2 className="text-lg font-semibold text-red-500">
          Danger Zone
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Permanently delete this project and its associated data.
        </p>

        <button
          type="button"
          onClick={() => setShowDeleteDialog(true)}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
        >
          Delete Project
        </button>
      </section>

      {showDeleteDialog && (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-gray-900">
            <h3 className="text-lg font-semibold">
              Delete project?
            </h3>

            <p className="mt-3 text-sm text-gray-500">
              Are you sure you want to delete{" "}
              <strong>{projectName}</strong>?
              This action cannot be undone.
            </p>

            {error && (
              <p className="mt-3 text-sm text-red-500">
                {error}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isPending}
                onClick={() => setShowDeleteDialog(false)}
                className="rounded-lg border px-4 py-2 text-sm"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isPending}
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white disabled:opacity-50"
              >
                {isPending ? "Deleting..." : "Delete Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}