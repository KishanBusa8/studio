import { notFound } from 'next/navigation';
import { projectsData } from '@/lib/projects-data';
import ProjectDetailsClient from './ProjectDetailsClient';

type ProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const resolvedParams = await params;
  const project = projectsData.find((p) => p.id === resolvedParams.id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailsClient project={project} />;
}
