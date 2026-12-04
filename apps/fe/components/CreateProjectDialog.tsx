"use client";

import { Project } from "@/app/(signed)/dashboard/types";
import { createProject } from "@/services/api/projects";
import { FormEvent, useState, useTransition } from "react";
import { createPortal } from "react-dom";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: (project: Project) => void;
  organizationId: string;
};

export default function CreateProjectDialog({
  open,
  onClose,
  onCreated,
  organizationId,
}: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!open) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Project name is required.");
      return;
    }

    startTransition(async () => {
      try {
        const res = await createProject(
          organizationId,
          name.trim(),
          description.trim(),
        );

        setName("");
        setDescription("");
        onCreated(res.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to create project. Please try again.",
        );
      }
    });
  };

  return createPortal(
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isPending) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-project-title"
        className="w-full max-w-md rounded-2xl border border-outline-variant/40 bg-surface-container-high p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2
              id="create-project-title"
              className="text-lg font-semibold text-on-surface"
            >
              Create a new project
            </h2>

            <p className="mt-1 text-sm text-on-surface-variant">
              Create a project to start monitoring your LLM applications.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            aria-label="Close dialog"
            className="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container-highest disabled:opacity-50"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="new-project-name"
              className="text-sm font-medium text-on-surface"
            >
              Project Name
            </label>

            <input
              id="new-project-name"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Production App"
              maxLength={100}
              required
              className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2.5 text-sm text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="new-project-description"
              className="text-sm font-medium text-on-surface"
            >
              Description <span className="text-outline">(Optional)</span>
            </label>

            <textarea
              id="new-project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this project used for?"
              rows={3}
              maxLength={500}
              className="w-full resize-none rounded-lg border border-outline-variant bg-surface px-3 py-2.5 text-sm text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="rounded-lg border cursor-pointer border-outline-variant px-4 py-2 text-sm font-medium text-on-surface hover:bg-surface-container-highest disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isPending || !name.trim()}
              className="rounded-lg bg-primary cursor-pointer px-4 py-2 text-sm font-medium text-on-primary hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Creating..." : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
