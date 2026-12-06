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
      aria-hidden="true"
      aria-labelledby="modal-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      id="create-project-modal"
      role="dialog"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isPending) {
          onClose();
        }
      }}
    >
      <div className="modal-panel w-full max-w-md rounded-xl border border-outline/50 bg-[#0f121b] p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary-container/20 text-inverse-primary border border-primary-container/30">
              <span
                className="material-symbols-outlined text-title-md"
                data-icon="add_circle"
              >
                add_circle
              </span>
            </div>
            <h2
              className="text-title-md font-title-md font-semibold "
              id="modal-title"
            >
              Create New Project
            </h2>
          </div>
          <button
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-surface-variant hover: hover:bg-surface-container-high/10 transition-colors"
            id="close-modal-btn"
            type="button"
            onClick={onClose}
            disabled={isPending}
          >
            <span
              className="material-symbols-outlined text-title-md"
              data-icon="close"
            >
              close
            </span>
          </button>
        </div>
        <form
          className="space-y-4"
          id="create-project-form"
          onSubmit={handleSubmit}
        >
          <div className="space-y-1.5">
            <label
              className="block text-label-sm font-label-sm "
              htmlFor="project-name-input"
            >
              Project Name
            </label>
            <input
              className="w-full h-10 px-3 rounded-lg bg-surface-container-low/70 border border-outline/50 text-body-md  placeholder:text-[#dfe2ef]/60 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/30 transition-all"
              id="project-name-input"
              placeholder="e.g., Fraud Detection Agent"
              required
              type="text"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
            />
          </div>
          <div className="space-y-1.5">
            <label
              className="block text-label-sm font-label-sm "
              htmlFor="project-desc-input"
            >
              Description
            </label>
            <textarea
              className="w-full p-3 rounded-lg bg-surface-container-low/70 border border-outline/50 text-body-md  placeholder:text-[#dfe2ef]/60 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/30 transition-all resize-none"
              id="project-desc-input"
              placeholder="Brief description of the LLM workflow..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
            ></textarea>
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              className="px-4 py-2 cursor-pointer rounded-lg text-label-md font-label-md  hover: hover:bg-surface-container-high/10 transition-colors"
              id="cancel-modal-btn"
              type="button"
              onClick={onClose}
              disabled={isPending}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-[#6063ee] text-white text-label-md font-label-md font-semibold hover:bg-[#4648d4] transition-all cursor-pointer active:scale-95"
              type="submit"
              disabled={isPending || !name.trim()}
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
