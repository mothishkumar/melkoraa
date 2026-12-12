import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import { services } from '@/data/content';

function ContactCta() {
  return (
    <section className="section cta-section">
      <div className="grid-bg" aria-hidden="true" />
      <div className="container-melk cta-inner text-center py-5">
        <Reveal>
          <h2 className="display-2 mb-3">Not sure where to start?</h2>
          <p className="lead-melk mb-5 mx-auto" style={{ maxWidth: 540 }}>
            Describe the problem you are trying to solve — we will help you shape the
            right technical approach, even before a proposal.
          </p>
          <Link to="/contact" className="btn-melk btn-melk-primary">
            Request a Quote
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <Seo
        title="Services — MELKORAA"
        description="Custom software, full-stack web applications, business management systems, CRM, dashboards, APIs, authentication and SSO, databases, enterprise applications and legacy modernization."
      />

      <section className="page-hero">
        <div className="container-melk">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h1 className="display-1 mb-4" style={{ maxWidth: 800 }}>
              Engineering capability, delivered end to end.
            </h1>
            <p className="lead-melk mb-0" style={{ maxWidth: 640 }}>
              Ten services that cover the full lifecycle of business software —
              from architecture and build to security, data and modernization.
            </p>
          </Reveal>
        </div>
      </section>

      {services.map((service, index) => (
        <section
          key={service.slug}
          id={service.slug}
          className={`section${index % 2 === 1 ? ' section-alt' : ''}`}
          aria-label={service.title}
          style={{ scrollMarginTop: 90 }}
        >
          <div className="container-melk">
            <div className="row g-5">
              <div className="col-lg-5">
                <Reveal>
                  <span className="icon-badge" aria-hidden="true">
                    <service.icon size={24} />
                  </span>
                  <h2 className="display-2 mb-3">{service.title}</h2>
                  <p className="lead-melk mb-4">{service.description}</p>
                  <span className="tech-label d-block mb-3">Typical use cases</span>
                  <ul className="check-list">
                    {service.useCases.map((useCase) => (
                      <li key={useCase}>
                        <CheckCircle2 size={18} aria-hidden="true" />
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
              <div className="col-lg-6 offset-lg-1">
                <Reveal delay={0.1}>
                  <div className="card-melk mb-4">
                    <span className="tech-label d-block mb-3">What you receive</span>
                    <ul className="check-list">
                      {service.deliverables.map((deliverable) => (
                        <li key={deliverable}>
                          <CheckCircle2 size={18} aria-hidden="true" />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="card-melk">
                    <span className="tech-label d-block mb-3">
                      Business problems this addresses
                    </span>
                    <ul className="check-list">
                      {service.businessProblems.map((problem) => (
                        <li key={problem}>
                          <CheckCircle2 size={18} aria-hidden="true" />
                          <span>{problem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      <ContactCta />
    </>
  );
}
