"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CreateProjectDialog from "../CreateProjectDialog";
import { Project } from "@/app/(signed)/dashboard/types";

export default function ProjectsList({
  projects,
  selectedProjectId,
  organizationId,
}: {
  projects: Project[];
  organizationId: string;
  selectedProjectId?: string;
}) {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleProjectCreated = (project: Project) => {
    setIsDialogOpen(false);

    router.push(`/analytics?projectId=${encodeURIComponent(project.id)}`);
    router.refresh();
  };

  return (
    <>
      <div className="space-y-6">
        {/* Header actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">
              Your Projects
            </h2>

            <p className="mt-1 text-sm text-on-surface-variant">
              Manage the projects in your organization.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsDialogOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-on-primary hover:opacity-90"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Create Project
          </button>
        </div>

        {/* Project list */}
        {projects.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => {
              const isSelected = project.id === selectedProjectId;

              return (
                <div
                  key={project.id}
                  className="rounded-xl border border-outline-variant/40 bg-surface-container/40 p-5 transition-colors hover:bg-surface-container-high"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-container-highest">
                        <span className="material-symbols-outlined text-primary">
                          neurology
                        </span>
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-on-surface">
                          {project.name}
                        </h3>

                        {isSelected && (
                          <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Currently selected
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 min-h-10 text-sm text-on-surface-variant">
                    {project.description || "No description provided."}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-outline-variant/30 pt-4">
                    <Link
                      href={`/dashboard?projectId=${encodeURIComponent(project.id)}`}
                      className="text-sm font-medium text-on-surface-variant hover:text-primary"
                    >
                      Open Project in Dashboard
                    </Link>

                    <Link
                      href={`/settings/project?projectId=${encodeURIComponent(project.id)}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                    >
                      Settings
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-outline-variant p-10 text-center">
            <span className="material-symbols-outlined text-4xl text-outline">
              folder_open
            </span>

            <h3 className="mt-3 font-semibold text-on-surface">
              No projects yet
            </h3>

            <p className="mt-1 text-sm text-on-surface-variant">
              Create your first project to start observing your LLM
              applications.
            </p>

            <button
              type="button"
              onClick={() => setIsDialogOpen(true)}
              className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-primary hover:opacity-90"
            >
              Create Your First Project
            </button>
          </div>
        )}
      </div>

      <CreateProjectDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onCreated={handleProjectCreated}
        organizationId={organizationId}
      />
    </>
  );
}
