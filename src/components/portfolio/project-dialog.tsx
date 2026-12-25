import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/data/projects";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ProjectVisual } from "./project-visual";

interface ProjectDialogProps {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDialog({ project, onOpenChange }: ProjectDialogProps) {
  return (
    <Dialog open={project !== null} onOpenChange={onOpenChange}>
      <DialogContent className="case-dialog">
        {project && (
          <div className="case-dialog-inner">
            <div className="case-dialog-heading">
              <div>
                <DialogTitle>{project.title}</DialogTitle>
                <DialogDescription>{project.tagline}</DialogDescription>
              </div>
              <a
                className="case-visit-button"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website <ArrowUpRight size={16} />
              </a>
            </div>
            <ProjectVisual
              project={project}
              className={
                project.fit === "contain"
                  ? "case-dialog-visual case-dialog-visual--wide"
                  : "case-dialog-visual"
              }
              priority
            />
            <div className="case-services">
              {project.categories.map((category) => (
                <span key={category}>{category}</span>
              ))}
            </div>
            <p className="case-summary">{project.summary}</p>
            <div className="case-details">
              {project.details.map((detail) => (
                <article key={detail.title}>
                  <h3>{detail.title}</h3>
                  <p>{detail.text}</p>
                </article>
              ))}
            </div>
            <a className="case-cta" href="mailto:shubhamkumar.codes@gmail.com">
              <span>
                <small>Interested in working together?</small>
                Start a conversation.
              </span>
              <span className="case-cta-icon">
                <ArrowUpRight size={22} />
              </span>
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
