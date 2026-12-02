"use client";

import { useState, useTransition } from "react";

export default function DangerZone({
  projectId,
  projectName,
}: {
  projectId: string;
  projectName: string;
}) {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
    //   await deleteProject(projectId);
    });
  }

  return (
    <div className="rounded-xl border border-destructive/30 p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-medium">Delete this project</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Permanently delete this project and its associated resources.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowConfirmation(true)}
          className="rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:opacity-90"
        >
          Delete Project
        </button>
      </div>

      {showConfirmation && (
        <div className="mt-5 rounded-lg border bg-muted/30 p-4">
          <h4 className="font-semibold">Are you absolutely sure?</h4>

          <p className="mt-2 text-sm text-muted-foreground">
            You are about to delete <strong>{projectName}</strong>.
            This action cannot be undone.
          </p>

          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setShowConfirmation(false)}
              disabled={isPending}
              className="rounded-md border px-4 py-2 text-sm hover:bg-muted"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={isPending}
              className="rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground disabled:opacity-50"
            >
              {isPending ? "Deleting..." : "Confirm Delete"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}