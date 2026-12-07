import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import ProjectCard from '@/components/projects/ProjectCard';
import { projects } from '@/data/content';

const filterCategories = [
  'All',
  'Web Applications',
  'E-commerce',
  'Enterprise Solutions',
  'Analytics',
] as const;

type Filter = (typeof filterCategories)[number];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.categories.includes(activeFilter)),
    [activeFilter]
  );

  return (
    <>
      <Seo
        title="Our Work — MELKORAA"
        description="Selected concept and demonstration projects from MELKORAA: e-commerce, business platforms and analytics applications."
      />

      <section className="page-hero">
        <div className="container-melk">
          <Reveal>
            <p className="eyebrow">Our Work</p>
            <h1 className="display-1 mb-4" style={{ maxWidth: 800 }}>
              Selected Work. Real Engineering.
            </h1>
            <p className="lead-melk mb-0" style={{ maxWidth: 660 }}>
              Concept and demonstration projects that show how we approach design,
              architecture and delivery. Each case study states its status plainly.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-label="Project listing">
        <div className="container-melk">
          <Reveal>
            <div
              className="d-flex flex-wrap gap-2 mb-5"
              role="group"
              aria-label="Filter projects by category"
            >
              {filterCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill${activeFilter === category ? ' active' : ''}`}
                  aria-pressed={activeFilter === category}
                  onClick={() => setActiveFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>

          {visibleProjects.length === 0 ? (
            <div className="text-center py-5">
              <p className="lead-melk mb-0">No projects in this category yet.</p>
            </div>
          ) : (
            <div className="row g-4">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project) => (
                  <motion.div
                    layout
                    key={project.slug}
                    className="col-md-6 col-lg-4"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
