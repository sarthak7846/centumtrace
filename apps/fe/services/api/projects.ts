"use server";

import { Project } from "@/app/(signed)/dashboard/types";
import { apiFetch } from "@/lib/api";
import { getCurrentUser } from "./user";
import { cache } from "react";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export const getSignedInProjects = cache(async () => {
  const user = await getCurrentUser();

  const organization = user.memberships[0]?.organization;

  if (!organization) {
    throw new Error("No organization found");
  }

  const projects = await getProjects(organization.id);

  return { projects, organizationId: organization.id, user };
});

export async function getFreshSignedInProjects() {
  const user = await getCurrentUser();

  const organization = user.memberships[0]?.organization;

  if (!organization) {
    throw new Error("No organization found");
  }

  const projects = await getProjects(organization.id);

  return { projects, organizationId: organization.id };
}

export async function resolveSelectedProject(projectId?: string) {
  const { projects } = await getSignedInProjects();

  if (projects.length === 0) redirect("/onboarding");

  // if (projects.length === 0) {
  //   return { projects, selectedProject: null };
  // }

  const selectedProject =
    projects.find((project) => project.id === projectId) ?? projects[0];

  return { projects, selectedProject };
}

export async function getProjects(organizationId: string): Promise<Project[]> {
  const res = await apiFetch(`/organization/${organizationId}/projects`);
  if (res.error) {
    throw new Error(res.message);
  }
  return res;
}

export async function createProject(
  organizationId: string,
  name: string,
  description: string,
) {
  const res = await apiFetch(`/project`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      organizationId,
      name,
      description,
    }),
  });
  return res;
}

export async function updateProject(
  projectId: string,
  name: string,
  description: string,
) {
  const res = await apiFetch(`/project/${projectId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      description,
    }),
  });

  return res;
}

export async function createAPIKey(projectId: string, name: string) {
  const res = await apiFetch(`/project/${projectId}/api-key`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
    }),
  });

  return res;
}

export async function getAllAPIKeys(projectId: string) {
  const res = await apiFetch(`/project/${projectId}/api-key`);
  if (res.error) {
    throw new Error(res.message);
  }
  return res;
}

export async function deleteProject(projectId: string) {
  await apiFetch(`/project/${projectId}`, {
    method: "DELETE",
  });

  // Fetch remaining projects after deletion
  const { projects } = await getFreshSignedInProjects();

  revalidatePath("/", "layout");

  return {
    nextProjectId: projects[0]?.id ?? null,
  };
}

export async function revokeAPIKey(projectId: string, apiKeyId: string) {
  const res = await apiFetch(`/project/${projectId}/api-key/${apiKeyId}`, {
    method: "DELETE",
  });

  return res;
}
