import { ArrowDownRight, ArrowUpRight } from "lucide-react";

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
                <span className="case-number">PROJECT / {project.number}</span>
                <DialogTitle>{project.title}</DialogTitle>
                <DialogDescription>{project.tagline}</DialogDescription>
                <a className="project-visit-link case-site-link" href={project.url} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={16} /></a>
              </div>
              <span className="case-number">({project.number})</span>
            </div>
            <ProjectVisual project={project} className="case-dialog-visual" priority />
            <div className="case-services">
              {project.categories.map((category) => (
                <span key={category}>{category}</span>
              ))}
            </div>
            <p className="case-summary">{project.summary}</p>
            <div className="case-details">
              {project.details.map((detail) => (
                <article key={detail.title}>
                  <span>{detail.title}</span>
                  <p>{detail.text}</p>
                </article>
              ))}
            </div>
            <a className="case-cta" href="mailto:shubhamkumar.codes@gmail.com">
              <span>
                <small>Like this direction?</small>Let's talk about your project.
              </span>
              <span className="case-cta-icon">
                <ArrowDownRight size={26} />
              </span>
            </a>
            <div className="case-end">
              Thoughtful work starts with a conversation <ArrowUpRight size={15} />
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
