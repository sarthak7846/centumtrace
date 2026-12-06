"use client";

import { updateProject } from "@/services/api/projects";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

type Project = {
  id: string;
  name: string;
  description?: string | null;
};

export default function ProjectSettingsForm({ project }: { project: Project }) {
  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description ?? "");

  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    startTransition(async () => {
      await updateProject(project.id, name, description);
      router.refresh();
    });
  }

  return (
    <form
      className="max-w-2xl space-y-5"
      id="general-settings-form"
      onSubmit={handleSubmit}
    >
      <div className="space-y-2">
        <label
          className="block font-label-md text-label-md text-[#dfe2ef]"
          htmlFor="project-name"
        >
          Project Name
        </label>
        <input
          className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-[#dfe2ef] font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all"
          id="project-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          required
        />
      </div>
      <div className="space-y-2">
        <label
          className="block font-label-md text-label-md text-[#dfe2ef]"
          htmlFor="project-description"
        >
          Description
        </label>
        <textarea
          className="w-full p-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-[#dfe2ef] font-body-md text-body-md focus:outline-none focus:border-[#c0c1ff] focus:ring-2 focus:ring-[#c0c1ff]/20 transition-all resize-none"
          id="project-description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
        />
      </div>
      <div className="pt-1 flex items-center gap-4">
        <button
          className="cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
          id="save-changes-btn"
          type="submit"
          disabled={isPending || !name.trim()}
        >{isPending ? "Saving..." : "Save Changes"}</button>
        <span
          className="hidden font-label-sm text-label-sm text-emerald-400 items-center gap-1.5"
          id="save-feedback"
        >
          <span className="material-symbols-outlined text-[16px]">
            check_circle
          </span>
          Changes saved
        </span>
      </div>
    </form>
  );
}
