import { getProjects } from "@/lib/api/projects";
import { buildMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { ProjectsClient } from "./_project/ProjectsClient";

export const metadata: Metadata = buildMetadata({
  title: "Projets web et applications à La Réunion",
  description:
    "Sites web, applications métier et solutions sur mesure réalisés pour des entreprises et indépendants à La Réunion. Découvrez mes projets.",
  path: "/projects",
});

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();

  return <ProjectsClient projects={projects} />;
}
