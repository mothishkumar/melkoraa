import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { processSteps, whyPoints } from '@/data/content';

const principles = [
  {
    title: 'Engineering discipline',
    description:
      'Architecture before code, code review before merge, testing before release. The unglamorous habits are what make software dependable.',
  },
  {
    title: 'Technical depth',
    description:
      'Full-stack capability across frontend, backend, data and infrastructure — so no layer of your system is a black box.',
  },
  {
    title: 'Business-oriented delivery',
    description:
      'Every sprint produces something the business can see and use. Progress is measured in working software, not status reports.',
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About — MELKORAA"
        description="MELKORAA is a software engineering and digital solutions studio. Technical depth, engineering discipline and business-oriented delivery."
      />

      <section className="page-hero">
        <div className="container-melk">
          <Reveal>
            <p className="eyebrow">About MELKORAA</p>
            <h1 className="display-1 mb-4" style={{ maxWidth: 820 }}>
              A software engineering studio, built like an engineering firm.
            </h1>
            <p className="lead-melk mb-0" style={{ maxWidth: 660 }}>
              MELKORAA is a software engineering and digital solutions studio. We design,
              build and maintain custom software for businesses that have outgrown
              generic tools.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-label="Our story">
        <div className="container-melk">
          <div className="row g-5">
            <div className="col-lg-7">
              <Reveal>
                <p className="eyebrow">The Story</p>
                <h2 className="display-2 mb-4">
                  From building products to engineering them.
                </h2>
                <div className="d-flex flex-column gap-4 lead-melk">
                  <p>
                    MELKORAA began as a product brand — a premium textile and fashion
                    label with its own e-commerce presence. Building and running that
                    digital experience taught us something more interesting than retail:
                    the engineering behind it was what made the business possible.
                  </p>
                  <p>
                    That realisation reshaped the company. Today MELKORAA is a software
                    engineering and digital solutions studio. The fashion brand lives on
                    as a portfolio project — a working example of how we think about
                    product design, commerce and brand in code.
                  </p>
                  <p className="mb-0">
                    We are engineers first. That means we care about how a system is
                    architected, how it fails, how it scales and how the next developer
                    feels opening the codebase a year later — not just how it looks in a
                    demo.
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="col-lg-5">
              <Reveal delay={0.1}>
                <div className="card-melk">
                  <span className="tech-label d-block mb-4">How we work</span>
                  <div className="d-flex flex-column gap-4">
                    {principles.map((principle) => (
                      <div className="about-value" key={principle.title}>
                        <CheckCircle2 size={20} aria-hidden="true" />
                        <div>
                          <h3 className="h6 fw-bold mb-1">{principle.title}</h3>
                          <p className="text-secondary-melk mb-0" style={{ fontSize: '0.9rem' }}>
                            {principle.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Approach and values">
        <div className="container-melk">
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title="What we hold ourselves to."
              description="These are the standards every MELKORAA engagement is measured against."
            />
          </Reveal>
          <div className="row g-4">
            {whyPoints.map((point, index) => (
              <div className="col-md-6 col-lg-4" key={point.title}>
                <Reveal delay={0.05 * index} className="h-100">
                  <div className="card-melk">
                    <h3 className="display-3 mb-2">{point.title}</h3>
                    <p className="text-secondary-melk mb-0" style={{ fontSize: '0.925rem' }}>
                      {point.description}
                    </p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-label="Process">
        <div className="container-melk">
          <Reveal>
            <SectionHeading
              eyebrow="How We Deliver"
              title="From Idea to Impact."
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

      <section className="section cta-section">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container-melk cta-inner text-center py-5">
          <Reveal>
            <h2 className="display-2 mb-3">Work with engineers who think like owners.</h2>
            <p className="lead-melk mb-5 mx-auto" style={{ maxWidth: 520 }}>
              Tell us about the system you need — we will tell you honestly how we would
              build it.
            </p>
            <Link to="/contact" className="btn-melk btn-melk-primary">
              Start a Conversation
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
