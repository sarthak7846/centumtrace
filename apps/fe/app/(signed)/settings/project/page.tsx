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
    <div className="mx-auto max-w-5xl space-y-10 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Project Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your project configuration and API keys.
        </p>
      </div>

      {/* General */}
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold">General</h2>
          <p className="text-sm text-muted-foreground">
            Update your project's basic information.
          </p>
        </div>

        <ProjectSettingsForm project={selectedProject} />
      </section>

      <div className="border-t" />

      {/* API Keys */}
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold">API Keys</h2>
          <p className="text-sm text-muted-foreground">
            Manage the API keys used by your applications to send traces.
          </p>
        </div>

        <ApiKeysSection
          projectId={selectedProject.id}
          initialApiKeys={apiKeys}
        />
      </section>

      {/* Danger Zone */}
      <ProjectDangerZone
        projectId={selectedProject.id}
        projectName={selectedProject.name}
      />
    </div>
  );
}
