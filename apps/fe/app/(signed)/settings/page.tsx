import { resolveSelectedProject } from "@/services/api/projects";
import Link from "next/link";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ projectId?: string; range?: Range }>;
}) {
  const params = await searchParams;

  const { selectedProject } = await resolveSelectedProject(params.projectId);

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-6 sm:px-8 py-10 pt-14">
      <div className="mb-space-xl anim-entry-1 delay-0">
        <h1 className="text-headline-lg text-[#f8fafc] font-headline-lg tracking-tight">
          Settings
        </h1>
        <p className="mt-space-xs font-body-md text-body-md text-slate-400">
          Manage your account and project configuration.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="anim-entry-2 group settings-card animate-entrance delay-100 flex flex-col justify-between p-6 rounded-xl bg-[#0f1424] border border-outline/25">
          <div>
            <div className="w-10 h-10 rounded-lg bg-primary-container/15 border border-primary-container/30 flex items-center justify-center mb-4 transition-all duration-200 group-hover:scale-105 group-hover:bg-primary-container/25 group-hover:border-primary-container/50 group-hover:shadow-md group-hover:shadow-primary-container/20">
              <span
                className="material-symbols-outlined  text-indigo-400  text-[22px]"
                data-icon="person"
              >
                person
              </span>
            </div>
            <h2 className="text-title-md font-title-md  mb-1.5">
              Account Settings
            </h2>
            <p className="text-body-md font-body-md  mb-6">
              Manage your profile and account information.
            </p>
          </div>
          <div>
            <Link
              className="inline-flex cursor-pointer items-center justify-center px-4 py-2.5 rounded-lg border border-outline/40 bg-surface-container-low text-label-md font-label-md  hover:border-outline/70 hover:-translate-y-0.5 hover:shadow-md hover:shadow-black/20 active:scale-95 transition-all duration-150"
              href="/settings/account"
            >
              Manage Account
            </Link>
          </div>
        </section>
        <section className="anim-entry-3 group settings-card animate-entrance delay-200 flex flex-col justify-between p-6 rounded-xl bg-[#0f1424] border border-outline/25">
          <div>
            <div className="w-10 h-10 rounded-lg bg-primary-container/15 border border-primary-container/30 flex items-center justify-center mb-4 transition-all duration-200 group-hover:scale-105 group-hover:bg-primary-container/25 group-hover:border-primary-container/50 group-hover:shadow-md group-hover:shadow-primary-container/20">
              <span
                className="material-symbols-outlined  text-indigo-400  text-[22px]"
                data-icon="settings"
              >
                settings
              </span>
            </div>
            <h2 className="text-title-md font-title-md  mb-1.5">
              Project Settings
            </h2>
            <p className="text-body-md font-body-md  mb-4">
              Manage your selected project's details, API keys, and
              configuration.
            </p>
            {/* <!-- Highlighted Inner Box --> */}
            <div className="p-3.5 rounded-lg bg-[#0f1424] border border-outline/25 mb-6 group-hover:border-outline/40 transition-colors duration-200">
              <span className="block text-label-sm font-label-sm  mb-0.5">
                Currently selected project
              </span>
              <span className="block text-label-md font-label-md font-semibold ">
                {selectedProject.name}
              </span>
            </div>
          </div>
          <div>
            <Link
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#6063ee] text-white text-label-md font-label-md font-semibold hover:bg-[#4648d4] transition-all cursor-pointer active:scale-95"
              href={`/settings/project?projectId=${selectedProject.id}`}
            >
              Manage Project
            </Link>
          </div>
        </section>
        <section className="anim-entry-4 group settings-card animate-entrance delay-300 flex flex-col justify-between p-6 rounded-xl bg-[#0f1424] border border-outline/25">
          <div>
            <div className="w-10 h-10 rounded-lg bg-primary-container/15 border border-primary-container/30 flex items-center justify-center mb-4 transition-all duration-200 group-hover:scale-105 group-hover:bg-primary-container/25 group-hover:border-primary-container/50 group-hover:shadow-md group-hover:shadow-primary-container/20">
              <span
                className="material-symbols-outlined  text-indigo-400  text-[22px]"
                data-icon="folder"
              >
                folder
              </span>
            </div>
            <h2 className="text-title-md font-title-md  mb-1.5">
              All Projects
            </h2>
            <p className="text-body-md font-body-md  mb-6">
              View, create, and manage all your organization's projects.
            </p>
          </div>
          <div>
            <Link
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-outline/40 bg-surface-container-low/40 text-label-md font-label-md  hover:bg-surface-container-low/80 hover:border-outline/70 hover:-translate-y-0.5 hover:shadow-md hover:shadow-black/20 active:scale-95 transition-all duration-150 cursor-pointer"
              href={`/settings/projects?projectId=${selectedProject?.id ?? ""}`}
            >
              Manage All Projects
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
