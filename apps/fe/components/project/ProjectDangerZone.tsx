"use client";

import { startNavigationProgress } from "@/lib/navigation-progress";
import { deleteProject } from "@/services/api/projects";
import { useRouter } from "next/navigation";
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
  const [confirmationText, setConfirmationText] = useState("");
  const router = useRouter();

  function handleDelete() {
    if (confirmationText !== projectName) return;

    setError(null);

    startTransition(async () => {
      try {
        const result = await deleteProject(projectId);
        setShowDeleteDialog(false);
        startNavigationProgress();

        if (result.nextProjectId) {
          router.replace(`/dashboard?projectId=${result.nextProjectId}`);
        } else {
          router.replace("/onboarding");
        }
      } catch (err) {
        console.error("Project deletion failed:", error);
        setError("Failed to delete project. Please try again.");
      }
    });
  }

  return (
    <>
      {/* <!-- 5. Danger Zone Section (ProjectDangerZone) --> */}
      <section className="anim-entry-5">
        <div className="rounded-xl bg-surface-container-low border border-error/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-title-md text-title-md font-semibold text-error">
              Danger Zone
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Permanently delete this project and all of its traces,
              evaluations, and API keys. This action cannot be undone.
            </p>
          </div>
          <button
            className="h-10 px-5 rounded-lg bg-error-container cursor-pointer hover:bg-error-container/80 text-error border border-error/30 font-label-md text-label-md font-semibold active:scale-95 transition-all duration-150 shrink-0"
            id="open-delete-modal-btn"
            type="button"
            onClick={() => setShowDeleteDialog(true)}
          >
            Delete Project
          </button>
        </div>
      </section>

      {showDeleteDialog && (
        <div
          className="fixed inset-0 z-9999 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity duration-200"
          id="delete-project-modal"
        >
          <div
            aria-modal="true"
            className="w-full max-w-md rounded-2xl border border-outline-variant/60 bg-surface-container-high p-6 shadow-2xl transition-all duration-200 scale-95"
            id="delete-project-dialog"
            role="alertdialog"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-error-container">
                <span className="material-symbols-outlined text-error">
                  warning
                </span>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#dfe2ef]">
                  Delete Project
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  Are you sure you want to delete <strong>{projectName}</strong>
                  ? This action cannot be undone and will permanently remove all
                  traces, API keys, and project settings.
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-2">
              <label
                className="block text-sm text-on-surface-variant"
                htmlFor="confirm-delete-input"
              >
                Type{" "}
                <span className="font-mono font-semibold text-[#dfe2ef]">
                  {projectName}
                </span>{" "}
                to confirm
              </label>
              <input
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2 text-sm text-[#dfe2ef] placeholder-on-surface-variant/60focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
                id="confirm-delete-input"
                placeholder="Support Bot"
                type="text"
                value={confirmationText}
                onChange={(event) => setConfirmationText(event.target.value)}
              />
            </div>
            <div className="mt-7 flex justify-end gap-3">
              <button
                className="rounded-lg cursor-pointer border border-outline-variant/60 px-4 py-2 text-sm font-medium text-[#dfe2ef] hover:bg-[#31353f] active:scale-95 transition-all"
                id="cancel-delete-modal-btn"
                type="button"
                disabled={isPending}
                onClick={() => setShowDeleteDialog(false)}
              >
                Cancel
              </button>
              <button
                className=" cursor-pointer rounded-lg bg-error px-4 py-2 text-sm font-medium text-on-error hover:bg-error/90 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                id="confirm-delete-modal-btn"
                type="button"
                disabled={isPending || confirmationText !== projectName}
                onClick={handleDelete}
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
