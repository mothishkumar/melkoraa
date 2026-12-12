import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import HeroVisual from '@/components/home/HeroVisual';
import ProjectCard from '@/components/projects/ProjectCard';
import { WhatsAppIcon } from '@/components/WhatsAppButton';
import {
  services,
  whatWeBuild,
  projects,
  techStack,
  processSteps,
  whyPoints,
  whatsappLink,
} from '@/data/content';

function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="container-melk">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <Reveal>
              <p className="eyebrow">Software Engineering &amp; Digital Solutions</p>
              <h1 className="display-1 mb-4">
                We turn complex ideas into powerful digital experiences.
              </h1>
              <p className="lead-melk mb-5" style={{ maxWidth: 560 }}>
                Custom software, full-stack applications and digital platforms engineered
                for growing businesses.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/contact" className="btn-melk btn-melk-primary">
                  Discuss Your Project
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-melk btn-melk-outline"
                >
                  <WhatsAppIcon size={18} />
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
          <div className="col-lg-5 d-none d-lg-block">
            <Reveal delay={0.15}>
              <HeroVisual />
            </Reveal>
          </div>
        </div>
      </div>
      <div className="container-melk hero-bottom-statement mt-5">
        <p className="hero-statement-text mb-0">
          Engineered with purpose. Built for what's next.
        </p>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section className="section" aria-label="About MELKORAA">
      <div className="container-melk">
        <div className="row g-5">
          <div className="col-lg-7">
            <Reveal>
              <h2 className="display-2">
                Technology should move your business forward.
              </h2>
            </Reveal>
          </div>
          <div className="col-lg-5 d-flex align-items-end">
            <Reveal delay={0.1}>
              <p className="lead-melk mb-0">
                We combine engineering expertise, thoughtful design and practical
                problem-solving to build software that makes businesses more efficient,
                connected and scalable.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="section section-alt" aria-label="Services">
      <div className="container-melk">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="What We Engineer"
            description="Engineering capabilities delivered end to end — from the first architecture conversation to production deployment."
          />
        </Reveal>
        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={service.slug}>
              <Reveal delay={0.06 * index} className="h-100">
                <Link
                  to={`/services#${service.slug}`}
                  className="card-melk service-card"
                  aria-label={`${service.title} — read more`}
                >
                  <span className="icon-badge" aria-hidden="true">
                    <service.icon size={22} />
                  </span>
                  <ArrowUpRight size={18} className="card-arrow" aria-hidden="true" />
                  <h3 className="display-3 mb-2">{service.title}</h3>
                  <p className="text-secondary-melk mb-0">{service.description}</p>
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatWeBuildSection() {
  return (
    <section className="section" aria-label="What we build">
      <div className="container-melk">
        <Reveal>
          <SectionHeading
            eyebrow="What We Build"
            title="Solutions for the way businesses actually work."
            description="From internal tools to customer-facing platforms — software shaped around real operational needs."
          />
        </Reveal>
        <div className="row g-3">
          {whatWeBuild.map((item, index) => (
            <div className="col-sm-6 col-lg-3" key={item.title}>
              <Reveal delay={0.04 * index} className="h-100">
                <div className="build-item">
                  <item.icon size={22} aria-hidden="true" />
                  <span style={{ fontSize: '0.925rem', fontWeight: 500 }}>
                    {item.title}
                  </span>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  return (
    <section className="section section-alt" aria-label="Featured projects">
      <div className="container-melk">
        <Reveal>
          <SectionHeading
            eyebrow="Our Work"
            title="Selected Work. Real Engineering."
            description="Products and platforms built by MELKORAA. Each one states its status plainly."
          />
        </Reveal>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-md-6" key={project.slug}>
              <Reveal delay={0.08 * index} className="h-100">
                <ProjectCard project={project} />
              </Reveal>
            </div>
          ))}
        </div>
        <Reveal>
          <div className="mt-5 text-center">
            <Link to="/portfolio" className="btn-melk btn-melk-outline">
              View All Projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TechStackSection() {
  return (
    <section className="section" aria-label="Technology stack">
      <div className="container-melk">
        <Reveal>
          <SectionHeading
            eyebrow="Technology"
            title="Built With The Right Technology."
            description="A proven, boring-in-the-right-places stack. Each project uses the technologies that fit its requirements — not every tool on this list."
          />
        </Reveal>
        <div>
          {techStack.map((group, index) => (
            <Reveal key={group.label} delay={0.05 * index}>
              <div className="tech-group">
                <div className="row g-4 align-items-start">
                  <div className="col-md-3">
                    <span className="tech-label">{group.label}</span>
                  </div>
                  <div className="col-md-9">
                    <div className="d-flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className="chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="section section-alt" aria-label="Our process">
      <div className="container-melk">
        <Reveal>
          <SectionHeading
            eyebrow="Our Process"
            title="From Idea to Impact."
            description="A disciplined, transparent delivery process — the same engineering rigour whether the project is four weeks or four months."
          />
        </Reveal>
        <div className="timeline">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={0.08 * index} className="timeline-step">
              <div className="timeline-dot" aria-hidden="true">
                {step.number}
              </div>
              <h3 className="display-3 mb-2">{step.title}</h3>
              <p className="text-secondary-melk mb-0">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <section className="section" aria-label="Why MELKORAA">
      <div className="container-melk">
        <div className="row g-5">
          <div className="col-lg-5">
            <Reveal>
              <p className="eyebrow">Why MELKORAA</p>
              <h2 className="display-2 mb-4">Engineering Beyond Expectations.</h2>
              <p className="lead-melk">
                Software is a long-term asset. We build it that way — with the
                discipline, structure and honesty that lasting systems require.
              </p>
            </Reveal>
          </div>
          <div className="col-lg-7">
            <div className="row g-4">
              {whyPoints.map((point, index) => (
                <div className="col-md-6" key={point.title}>
                  <Reveal delay={0.05 * index}>
                    <div className="about-value">
                      <CheckCircle2 size={20} aria-hidden="true" />
                      <div>
                        <h3 className="h6 fw-bold mb-1">{point.title}</h3>
                        <p className="text-secondary-melk mb-0" style={{ fontSize: '0.9rem' }}>
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCta() {
  return (
    <section className="section cta-section" aria-label="Contact">
      <div className="grid-bg" aria-hidden="true" />
      <div className="container-melk cta-inner text-center py-5">
        <Reveal>
          <h2 className="display-2 mb-3">Have a challenge worth solving?</h2>
          <p className="lead-melk mb-5 mx-auto" style={{ maxWidth: 520 }}>
            Let's discuss how technology can help your business move forward.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/contact" className="btn-melk btn-melk-primary">
              Request a Quote
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-melk btn-melk-outline"
            >
              <WhatsAppIcon size={18} />
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="MELKORAA — Software Engineering & Digital Solutions"
        description="Custom software, full-stack applications and digital platforms engineered for growing businesses."
      />
      <Hero />
      <Introduction />
      <ServicesSection />
      <WhatWeBuildSection />
      <FeaturedProjects />
      <TechStackSection />
      <ProcessSection />
      <WhySection />
      <ContactCta />
    </>
  );
}
