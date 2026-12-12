import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import type { Project } from '@/data/content';
import { projects, statusClass } from '@/data/content';

interface ProjectDetailProps {
  project: Project;
}

function ProjectShowcase({ project }: { project: Project }) {
  return (
    <div className="project-visual" style={{ height: 380 }} aria-hidden="true">
      <div className="grid-bg" />
      <div className="mock-window" style={{ marginInline: 'clamp(16px, 8%, 96px)' }}>
        <div className="mock-window-bar">
          <span />
          <span />
          <span />
        </div>
        <div className="mock-window-body">
          <div className="mock-line" style={{ width: '22%', height: 12 }} />
          <div className="row g-3 mt-1 w-100 mx-auto">
            {[1, 2, 3].map((col) => (
              <div className="col-4" key={col}>
                <div
                  style={{
                    height: 64,
                    borderRadius: 6,
                    background:
                      col === 2
                        ? `${project.accent}22`
                        : 'rgba(40, 44, 52, 0.6)',
                    border: `1px solid ${col === 2 ? project.accent : 'var(--border)'}55`,
                  }}
                />
              </div>
            ))}
          </div>
          <div className="mock-line" style={{ width: '88%' }} />
          <div className="mock-line" style={{ width: '74%' }} />
          <div className="mock-line" style={{ width: '82%' }} />
        </div>
      </div>
      <div className="project-visual-bars" style={{ opacity: 0.5 }}>
        {[30, 55, 42, 75, 60, 88, 50, 68].map((height, i) => (
          <span
            key={i}
            style={{
              height: `${height}%`,
              backgroundColor: i % 3 === 0 ? project.accent : '#1d2129',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const index = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <>
      <Seo
        title={`${project.title} — MELKORAA`}
        description={project.description}
      />

      <section className="page-hero">
        <div className="container-melk">
          <Reveal>
            <Link
              to="/portfolio"
              className="link-arrow mb-4 d-inline-flex"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              All Projects
            </Link>
            <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
              <span className="project-id">PROJECT {project.id}</span>
              <span className={`status-badge ${statusClass(project.status)}`}>
                {project.status}
              </span>
            </div>
            <h1 className="display-1 mb-3" style={{ maxWidth: 820 }}>
              {project.title}
            </h1>
            <p className="project-category mb-0">{project.category}</p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-melk btn-melk-outline mt-4"
              >
                Visit Live Site
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section" aria-label="Project showcase">
        <div className="container-melk">
          <Reveal>
            <ProjectShowcase project={project} />
          </Reveal>
        </div>
      </section>

      <section className="section pt-0" aria-label="Case study">
        <div className="container-melk">
          <div className="row g-5">
            <div className="col-lg-8">
              <Reveal>
                <div className="mb-5">
                  <h2 className="display-3 mb-3">Overview</h2>
                  <p className="lead-melk mb-0">{project.overview}</p>
                </div>
                <div className="mb-5">
                  <h2 className="display-3 mb-3">Business Challenge</h2>
                  <p className="lead-melk mb-0">{project.challenge}</p>
                </div>
                <div className="mb-5">
                  <h2 className="display-3 mb-3">Solution</h2>
                  <p className="lead-melk mb-0">{project.solution}</p>
                </div>
                <div>
                  <h2 className="display-3 mb-3">Features</h2>
                  <div className="row g-3">
                    {project.features.map((feature) => (
                      <div className="col-md-6" key={feature}>
                        <div className="about-value">
                          <CheckCircle2 size={18} aria-hidden="true" />
                          <span className="text-secondary-melk" style={{ fontSize: '0.925rem' }}>
                            {feature}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="col-lg-4">
              <Reveal delay={0.1}>
                <div className="card-melk mb-4">
                  <span className="detail-meta-label">Project Status</span>
                  <p className="text-secondary-melk" style={{ fontSize: '0.925rem' }}>
                    {project.status === 'Live'
                      ? 'Live and in use. Built and maintained by MELKORAA.'
                      : 'In active development by MELKORAA. Features are described as planned scope, not as a finished release.'}
                  </p>
                </div>
                <div className="card-melk mb-4">
                  <span className="detail-meta-label">Technology Stack</span>
                  <div className="d-flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="card-melk">
                  <span className="detail-meta-label">Categories</span>
                  <div className="d-flex flex-wrap gap-2">
                    {project.categories.map((category) => (
                      <span key={category} className="chip">
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container-melk cta-inner">
          <div className="row align-items-center g-4">
            <div className="col-md-8">
              <Reveal>
                <p className="eyebrow mb-2">Next Project</p>
                <h2 className="display-2 mb-0">{nextProject.title}</h2>
              </Reveal>
            </div>
            <div className="col-md-4 text-md-end">
              <Reveal delay={0.1}>
                <Link
                  to={`/portfolio/${nextProject.slug}`}
                  className="btn-melk btn-melk-primary"
                >
                  View Project
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
