import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  project: Project;
  className?: string;
  priority?: boolean;
}

export function ProjectVisual({ project, className, priority = false }: ProjectVisualProps) {
  return (
    <div
      className={cn("project-visual project-visual--screenshot", className)}
      style={project.surface ? { backgroundColor: project.surface } : undefined}
    >
      <img
        src={project.preview}
        alt={`${project.title} website preview`}
        width={project.previewWidth}
        height={project.previewHeight}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </div>
  );
}
