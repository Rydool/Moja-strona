import type { Metadata } from "next";
import ProjectView from "../../../../components/views/ProjectView";
import { projects } from "../../../../data/projects";
import { projectMetadata } from "../../../../lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return projectMetadata((await params).slug, "en");
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  return <ProjectView slug={(await params).slug} lang="en" />;
}
