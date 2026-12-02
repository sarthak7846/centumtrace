import ApiKeysSection from "@/components/settings/APIKeysSection";
import ProjectSettingsForm from "@/components/settings/ProjectSettingsForm";
import { getAllAPIKeys, resolveSelectedProject } from "@/services/api/projects";
import { notFound, redirect } from "next/navigation";
type Props = {
  searchParams: Promise<{
    projectId?: string;
  }>;
};

export default async function ProjectSettingsPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  if (!params.projectId) {
    redirect("/settings");
  }

  const { selectedProject } = await resolveSelectedProject(
    params.projectId
  );

  if (!selectedProject) {
    notFound();
  }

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

      <div className="border-t" />

      {/* Danger Zone */}
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-destructive">
            Danger Zone
          </h2>
          <p className="text-sm text-muted-foreground">
            Permanently delete this project and its associated resources.
          </p>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-destructive/30 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-medium">Delete this project</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              This action cannot be undone. Make sure you understand
              what will happen to the project's data before proceeding.
            </p>
          </div>

          <form
            // action={async () => {
            //   "use server";
            //   const { deleteProject } = await import("./actions");
            //   await deleteProject(selectedProject.id);
            // }}
          >
            <button
              type="submit"
              className="rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:opacity-90"
            >
              Delete Project
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}