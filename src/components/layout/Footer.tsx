import { Link } from 'react-router-dom';
import { Globe, Linkedin, Mail, Phone } from 'lucide-react';
import { navItems, services, contactEmail, contactPhone, founder, serviceCoverage, whatsappLink } from '@/data/content';
import { WhatsAppIcon } from '@/components/WhatsAppButton';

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
                <a href={whatsappLink()} target="_blank" rel="noreferrer noopener">
                  <WhatsAppIcon size={15} /> WhatsApp
                </a>
              </li>
              <li>
                <a href={contactPhone.href}>
                  <Phone size={15} aria-hidden="true" /> {contactPhone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactEmail}`}>
                  <Mail size={15} aria-hidden="true" /> {contactEmail}
                </a>
              </li>
            </ul>
            <p className="text-secondary-melk small mb-3">Serving {serviceCoverage}.</p>
            <div className="d-flex gap-2">
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="social-link"
                aria-label={`${founder.name}, founder of MELKORAA, on LinkedIn`}
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a
                href={founder.portfolio}
                target="_blank"
                rel="noreferrer noopener"
                className="social-link"
                aria-label={`${founder.name}'s portfolio`}
              >
                <Globe size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <small className="text-secondary-melk">
            © {year} MELKORAA. All rights reserved.
          </small>
          <small className="text-secondary-melk d-flex gap-3">
            <Link to="/privacy">Privacy Policy</Link>
            <span>melkoraa.in</span>
          </small>
        </div>
      </div>
    </footer>
  );
}
