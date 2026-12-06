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
      {/* <!-- 2. Section Header ("Your Projects") --> */}
      <section
        className="flex flex-col sm:flex-row sm:items-center anim-entry-2 sm:justify-between gap-4 pt-2 border-t border-outline/30 animate-fade-in-up"
        style={{ animationDelay: "80ms" }}
      >
        <div className="space-y-1">
          <h2 className="text-title-md font-title-md font-semibold ">
            Your Projects
          </h2>
          <p className="text-body-md font-body-md ">
            Manage the projects in your organization.
          </p>
        </div>
        <button
          className="btn-shimmer cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
          id="open-create-modal-btn"
          type="button"
          onClick={() => setIsDialogOpen(true)}
        >
          <span
            className="material-symbols-outlined text-title-md"
            data-icon="add"
          >
            add
          </span>
          <span>Create Project</span>
        </button>
      </section>
      {/* <!-- 3. 2-Column Project Cards Grid --> */}
      <section className="grid gap-4 sm:grid-cols-2 anim-entry-3">
        {/* <!-- Card 1: Support Bot --> */}
        {projects.map((project) => {
          const isSelected = project.id === selectedProjectId;

          return (
            <article
              className="group flex flex-col justify-between p-6 rounded-xl border border-outline/40 hover:border-[#6366f1]/70 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_-6px_rgba(99,102,241,0.22)] transition-all duration-200 bg-[#0f121b] animate-fade-in-up"
              style={{ animationDelay: "140ms" }}
              key={project.id}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-container/15  border border-primary-container/30 group-hover:scale-105 group-hover:bg-primary-container/25 group-hover:shadow-[0_0_16px_rgba(99,102,241,0.3)] transition-all duration-200">
                      <span
                        className="material-symbols-outlined text-indigo-400 text-title-md"
                        data-icon="neurology"
                      >
                        neurology
                      </span>
                    </div>
                    <div>
                      <h3 className="text-title-md font-title-md font-semibold ">
                        {project.name}
                      </h3>
                      {isSelected && (
                        <div className="inline-flex items-center gap-1.5 mt-1 px-2 py-0.5 rounded-full bg-tertiary/20 border border-tertiary-fixed-dim/30 text-caption font-caption text-tertiary-fixed-dim">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="radar-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-fixed-dim opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-tertiary-fixed-dim"></span>
                          </span>
                          <span>Currently selected</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-body-md font-body-md ">
                  {project.description || "No description provided."}
                </p>
              </div>
              <div className="flex items-center justify-between pt-5 mt-6 border-t border-outline/30">
                <Link
                  className="text-label-md font-label-md   transition-colors"
                  href={`/dashboard?projectId=${encodeURIComponent(project.id)}`}
                >
                  Open Project in Dashboard
                </Link>
                <Link
                  className="group/link inline-flex items-center gap-1 text-label-md font-label-md  hover:text-primary-fixed transition-colors"
                  href={`/settings/project?projectId=${encodeURIComponent(project.id)}`}
                >
                  <span>Settings</span>
                  <span className="inline-block transition-transform duration-150 group-hover/link:translate-x-0.75">
                    →
                  </span>
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      <CreateProjectDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onCreated={handleProjectCreated}
        organizationId={organizationId}
      />
    </>
  );
}
