import ProjectsList from "@/components/project/ProjectsList";
import {
  getSignedInProjects,
  resolveSelectedProject,
} from "@/services/api/projects";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{
    projectId?: string;
  }>;
}) {
  const params = await searchParams;

  const [{ projects,organizationId }, selection] = await Promise.all([
    getSignedInProjects(),
    resolveSelectedProject(params.projectId),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-on-surface-variant">
          <span>Settings</span>
          <span>/</span>
          <span className="text-on-surface">Projects</span>
        </div>

        <h1 className="mt-3 text-2xl font-semibold text-on-surface">
          Manage Projects
        </h1>

        <p className="mt-1 text-sm text-on-surface-variant">
          Create, view, and manage all your organization's projects.
        </p>
      </div>

      <ProjectsList
        projects={projects}
        selectedProjectId={selection.selectedProject?.id}
        organizationId={organizationId}
      />
    </div>
  );
}
