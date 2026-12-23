import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { projects, type Project } from "@/data/projects";
import { ProjectVisual } from "./project-visual";
import { ProjectDialog } from "./project-dialog";

export function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="portfolio-site simple-portfolio" id="top">
      <header className="simple-header">
        <a href="#top" className="simple-name">Shubham Kumar<span>Web design & development</span></a>
        <a className="simple-contact-link" href="mailto:shubhamkumar.codes@gmail.com">
          Get in touch <ArrowUpRight size={16} />
        </a>
      </header>

      <main className="simple-main">
        <div className="simple-work-heading"><h2>Selected work</h2><span>01 — 04 / Websites & digital products</span></div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <button
                className="project-card-button"
                onClick={() => setSelectedProject(project)}
                aria-label={`View ${project.title} project details`}
              >
                <div className="project-card-visual">
                  <ProjectVisual project={project} priority={project.number === "01"} />
                </div>
              </button>
              <div className="simple-project-caption">
                  <div>
                    <span className="simple-project-number">{project.number} / {new URL(project.url).hostname}</span>
                    <h2>{project.title}</h2>
                    <p>{project.categories.join(" · ")}</p>
                    <p className="simple-project-description">{project.tagline}</p>
                  </div>
              </div>
              <div className="simple-project-actions">
                <button className="simple-details-link" onClick={() => setSelectedProject(project)} aria-label={`Read about ${project.title}`}>Project details</button>
                <a className="project-visit-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} website`}>Visit website <ArrowUpRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>

        <section className="simple-contact" id="contact" aria-label="Contact">
          <span>Have something in mind?</span>
          <a href="mailto:shubhamkumar.codes@gmail.com">shubhamkumar.codes@gmail.com <ArrowUpRight size={22} /></a>
        </section>
      </main>

      <footer className="simple-footer"><span>© 2026 Shubham Kumar</span><a href="#top">Back to top ↑</a></footer>

      <ProjectDialog
        project={selectedProject}
        onOpenChange={(open) => { if (!open) setSelectedProject(null); }}
      />
    </div>
  );
}
