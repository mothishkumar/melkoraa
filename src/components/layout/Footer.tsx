import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import { navItems, services, contactEmail } from '@/data/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container-melk">
        <div className="row g-5 py-5">
          <div className="col-lg-4">
            <Link to="/" className="brand mb-3 d-inline-flex" aria-label="MELKORAA home">
              <span className="brand-mark" aria-hidden="true">
                M
              </span>
              <span className="brand-word">MELKORAA</span>
            </Link>
            <p className="text-secondary-melk mb-0" style={{ maxWidth: 320 }}>
              Software engineering and digital solutions. Custom software, full-stack
              applications and digital platforms engineered for growing businesses.
            </p>
          </div>

          <div className="col-6 col-lg-2 offset-lg-1">
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links list-unstyled mb-0">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-links list-unstyled mb-0">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services#${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3">
            <h3 className="footer-heading">Contact</h3>
            <ul className="footer-links list-unstyled mb-4">
              <li>
                <a href={`mailto:${contactEmail}`}>
                  <Mail size={15} aria-hidden="true" /> {contactEmail}
                </a>
              </li>
            </ul>
            <div className="d-flex gap-2">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer noopener"
                className="social-link"
                aria-label="MELKORAA on LinkedIn (placeholder)"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer noopener"
                className="social-link"
                aria-label="MELKORAA on GitHub (placeholder)"
              >
                <Github size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <small className="text-secondary-melk">
            © {year} MELKORAA. All rights reserved.
          </small>
          <small className="text-secondary-melk">melkoraa.in</small>
        </div>
      </div>
    </footer>
  );
}
