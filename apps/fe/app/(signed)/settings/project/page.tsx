import ProjectDangerZone from "@/components/project/ProjectDangerZone";
import ApiKeysSection from "@/components/settings/APIKeysSection";
import ProjectSettingsForm from "@/components/settings/ProjectSettingsForm";
import { getAllAPIKeys, resolveSelectedProject } from "@/services/api/projects";
import { redirect } from "next/navigation";

export default async function ProjectSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ projectId?: string; range?: Range }>;
}) {
  const params = await searchParams;

  if (!params.projectId) {
    redirect("/settings");
  }

  const { selectedProject } = await resolveSelectedProject(params.projectId);
  const apiKeys = await getAllAPIKeys(selectedProject.id);

  return (
    <main className="w-full max-w-5xl mx-auto p-6 space-y-10 mt-14">
      <section className="anim-entry-1 space-y-2">
        <h1 className="font-headline-md text-headline-md font-semibold text-[#dfe2ef]">
          Project Settings
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Manage your project configuration and API keys.
        </p>
      </section>
      <section className="anim-entry-2 space-y-6">
        <div>
          <h2 className="font-title-md text-title-md font-semibold text-[#dfe2ef]">
            General
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Update your project's basic information.
          </p>
        </div>
        <ProjectSettingsForm project={selectedProject} />
      </section>
      <hr className="anim-entry-3 border-t border-outline-variant/40" />
      <section className="anim-entry-4 space-y-5">
        <div className="flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-title-md text-title-md font-semibold text-[#dfe2ef]">
              API Keys
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Manage the API keys used by your applications to send traces.
            </p>
          </div>
        </div>

        <ApiKeysSection
          projectId={selectedProject.id}
          initialApiKeys={apiKeys}
        />
      </section>

      <ProjectDangerZone
        projectId={selectedProject.id}
        projectName={selectedProject.name}
      />
    </main>
  );
}
