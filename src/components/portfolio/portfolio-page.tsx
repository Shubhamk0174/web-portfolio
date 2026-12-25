import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { projects, type Project } from "@/data/projects";
import linkedinIcon from "@/assets/icons/linkedin.svg";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "./project-visual";
import { ProjectDialog } from "./project-dialog";

export function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="portfolio-site simple-portfolio" id="top">
      <header className="simple-header">
        <a href="#top" className="simple-name">
          Shubham Kumar
          <span>Web design and development</span>
        </a>
        <div className="simple-header-actions">
          <a
            className="simple-social-link"
            href="https://www.linkedin.com/in/shubhamkumar-profile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <img src={linkedinIcon} alt="" width={20} height={20} />
          </a>
          <a className="simple-contact-link" href="mailto:shubhamkumar.codes@gmail.com">
            Get in touch <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <main className="simple-main">
        <div className="simple-work-heading">
          <h1>Featured work</h1>
          <span>Click on any project to explore more about it</span>
        </div>

        <div className="showcase-grid">
          {projects.map((project, index) => (
            <article className="showcase-card" key={project.id}>
              <div className="showcase-card-frame">
                <button
                  type="button"
                  className="showcase-card-media"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                >
                  <ProjectVisual
                    project={project}
                    className={cn(
                      "showcase-card-visual",
                      project.fit === "contain" && "showcase-card-visual--contain",
                    )}
                    priority={index < 2}
                  />
                </button>

                <a
                  className="showcase-card-visit"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} website`}
                >
                  Visit website <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="showcase-card-bar">
                <div className="showcase-card-heading">
                  <button
                    type="button"
                    className="showcase-card-title"
                    onClick={() => setSelectedProject(project)}
                  >
                    {project.title}
                  </button>
                  <p className="showcase-card-label">{project.label}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="simple-contact" id="contact" aria-label="Contact">
          <span>Have a project in mind?</span>
          <div className="simple-contact-links">
            <a href="mailto:shubhamkumar.codes@gmail.com">
              shubhamkumar.codes@gmail.com <ArrowUpRight size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/shubhamkumar-profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="simple-footer">
        <span>© 2026 Shubham Kumar</span>
        <a href="#top">Back to top</a>
      </footer>

      <ProjectDialog
        project={selectedProject}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />
    </div>
  );
}
