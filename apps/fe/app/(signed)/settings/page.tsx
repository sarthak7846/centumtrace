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
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account and project configuration.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Account Settings */}
        <div className="rounded-xl border bg-card p-6">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            <span className="text-lg">👤</span>
          </div>

          <h2 className="text-lg font-semibold">Account Settings</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Manage your profile and account information.
          </p>

          <Link
            href="/settings/account"
            className="mt-6 inline-flex rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            Manage Account
          </Link>
        </div>

        {/* Project Settings */}
        <div className="rounded-xl border bg-card p-6">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            <span className="text-lg">⚙️</span>
          </div>

          <h2 className="text-lg font-semibold">Project Settings</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Manage your selected project's details, API keys, and configuration.
          </p>

          {selectedProject ? (
            <>
              <div className="mt-5 rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">
                  Currently selected project
                </p>
                <p className="mt-1 font-medium">{selectedProject.name}</p>
              </div>

              <Link
                href={`/settings/project?projectId=${selectedProject.id}`}
                className="mt-5 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Manage Project
              </Link>
            </>
          ) : (
            <p className="mt-5 text-sm text-muted-foreground">
              Create a project before managing project settings.
            </p>
          )}
        </div>
      </div>

      {/* All Projects */}
      <div className="rounded-xl border bg-card p-6">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
          <span className="text-lg">📁</span>
        </div>

        <h2 className="text-lg font-semibold">All Projects</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          View, create, and manage all your organization's projects.
        </p>

        <Link
          href={`/settings/projects?projectId=${selectedProject?.id ?? ""}`}
          className="mt-6 inline-flex rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          Manage All Projects
        </Link>
      </div>
    </div>
  );
}
