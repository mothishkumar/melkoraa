import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { statusClass } from '@/data/content';
import type { Project } from '@/data/content';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="project-card"
      aria-label={`View project: ${project.title}`}
    >
      <div className="project-visual" style={{ height: 200 }} aria-hidden="true">
        <div className="grid-bg" />
        <div className="mock-window">
          <div className="mock-window-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-window-body">
            <div className="mock-line" style={{ width: '35%' }} />
            <div className="mock-line" style={{ width: '80%' }} />
            <div className="mock-line" style={{ width: '65%' }} />
            <div className="mock-line" style={{ width: '72%' }} />
          </div>
        </div>
        <div className="project-visual-bars">
          {[38, 62, 45, 80, 55, 92, 70, 48, 85, 60].map((height, i) => (
            <span
              key={i}
              style={{
                height: `${height}%`,
                backgroundColor: i % 3 === 0 ? project.accent : '#22262e',
                opacity: i % 3 === 0 ? 0.8 : 1,
              }}
            />
          ))}
        </div>
      </div>
      <div className="project-card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="project-id">PROJECT {project.id}</span>
          <span
            className={`status-badge ${statusClass(project.status)}`}
          >
            {project.status}
          </span>
        </div>
        <h3 className="display-3 mb-2">{project.title}</h3>
        <p className="project-category mb-3">{project.category}</p>
        <p className="text-secondary-melk" style={{ fontSize: '0.925rem' }}>
          {project.description}
        </p>
        <span className="link-arrow mt-auto">
          View Project
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
