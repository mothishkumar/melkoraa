import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import { solutionCategories } from '@/data/content';

function ContactCta() {
  return (
    <section className="section cta-section">
      <div className="grid-bg" aria-hidden="true" />
      <div className="container-melk cta-inner text-center py-5">
        <Reveal>
          <h2 className="display-2 mb-3">See your problem in this list?</h2>
          <p className="lead-melk mb-5 mx-auto" style={{ maxWidth: 540 }}>
            These categories are starting points, not a catalogue. Bring us the business
            requirement — the solution follows.
          </p>
          <Link to="/contact" className="btn-melk btn-melk-primary">
            Start a Conversation
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default function Solutions() {
  return (
    <>
      <Seo
        title="Solutions — MELKORAA"
        description="Business solutions covering operations management, workflow automation, customer management, reporting and analytics, digital commerce and system integration."
      />

      <section className="page-hero">
        <div className="container-melk">
          <Reveal>
            <p className="eyebrow">Solutions</p>
            <h1 className="display-1 mb-4" style={{ maxWidth: 800 }}>
              Built around business requirements, not job titles.
            </h1>
            <p className="lead-melk mb-0" style={{ maxWidth: 640 }}>
              We organise what we build by the problem it solves. Start from the outcome
              your business needs — the technology follows from there.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-label="Solution categories">
        <div className="container-melk">
          <div className="row g-4">
            {solutionCategories.map((category, index) => (
              <div className="col-md-6" key={category.slug}>
                <Reveal delay={0.05 * index} className="h-100">
                  <article className="card-melk">
                    <span className="icon-badge" aria-hidden="true">
                      <category.icon size={22} />
                    </span>
                    <h2 className="display-3 mb-2">{category.title}</h2>
                    <p className="text-secondary-melk mb-4">{category.description}</p>
                    <span className="tech-label d-block mb-3">Capabilities</span>
                    <ul className="check-list">
                      {category.capabilities.map((capability) => (
                        <li key={capability}>
                          <CheckCircle2 size={18} aria-hidden="true" />
                          <span>{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
