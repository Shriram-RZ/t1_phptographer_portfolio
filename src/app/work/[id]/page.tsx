import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PROJECTS } from '@/lib/data';
import { ProjectDetail } from '@/components/ProjectDetail';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return {};

  return {
    title: `${project.title} — SHRI Studio`,
    description: `${project.title} — ${project.cat} photography by SHRI. Shot in ${project.loc}, ${project.year} on ${project.cam}.`,
    openGraph: {
      title: `${project.title} — SHRI Studio`,
      description: `${project.cat} photography by SHRI. ${project.loc}, ${project.year}.`,
      images: [{ url: project.img }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
