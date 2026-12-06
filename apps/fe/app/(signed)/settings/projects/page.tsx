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

  const [{ projects, organizationId }, selection] = await Promise.all([
    getSignedInProjects(),
    resolveSelectedProject(params.projectId),
  ]);

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto p-6 mt-14 space-y-8 ">
      <section
        className="space-y-2 animate-fade-in-up anim-entry-1"
        style={{ animationDelay: "0ms" }}
      >
        <h1 className="text-headline-md font-headline-md font-semibold ">
          Manage Projects
        </h1>
        <p className="text-body-md font-body-md ">
          Create, view, and manage all your organization's projects.
        </p>
      </section>

      <ProjectsList
        projects={projects}
        selectedProjectId={selection.selectedProject?.id}
        organizationId={organizationId}
      />
    </main>
  );
}
