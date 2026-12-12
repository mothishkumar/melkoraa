import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { FormEvent, ReactNode } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Mail, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import { WhatsAppIcon } from '@/components/WhatsAppButton';
import {
  projectTypes,
  budgetRanges,
  contactEmail,
  contactPhone,
  serviceCoverage,
  whatsappLink,
} from '@/data/content';
import {
  buildMailtoLink,
  buildWhatsappEnquiryLink,
  submitEnquiry,
} from '@/services/enquiryService';
import type { DeliveryMethod, EnquiryPayload, SubmitStatus } from '@/services/enquiryService';

type FormState = EnquiryPayload;

const initialForm: FormState = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  projectType: '',
  budget: '',
  description: '',
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  const email = form.email.trim();
  const phoneDigits = form.phone.replace(/\D/g, '');

  if (!form.fullName.trim()) errors.fullName = 'Please enter your name.';
  if (!email && !phoneDigits) {
    errors.email = 'Please give an email or a phone number so we can reply.';
  } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (form.phone.trim() && (phoneDigits.length < 8 || phoneDigits.length > 15)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (form.description.trim().length < 10) {
    errors.description = 'Please tell us a little about your project.';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [delivery, setDelivery] = useState<DeliveryMethod>('endpoint');
  const [failedPayload, setFailedPayload] = useState<EnquiryPayload | null>(null);

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || ((field === 'phone' || field === 'email') && errors.email)) {
      setErrors((prev) => ({ ...prev, [field]: undefined, ...(field === 'phone' ? { email: undefined } : {}) }));
    }
  };

  const checkForm = () => {
    const validation = validate(form);
    setErrors(validation);
    return Object.keys(validation).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!checkForm()) return;

    setStatus('submitting');
    setFailedPayload(null);
    try {
      const method = await submitEnquiry(form);
      setDelivery(method);
      setStatus('success');
      setForm(initialForm);
    } catch {
      setFailedPayload(form);
      setStatus('error');
    }
  };

  const sendOnWhatsapp = () => {
    if (!checkForm()) return;
    window.open(buildWhatsappEnquiryLink(form), '_blank', 'noopener,noreferrer');
  };

  const field = (
    name: keyof FormState,
    label: string,
    input: ReactNode,
    error?: string,
    optional = false
  ) => (
    <div className="col-md-6">
      <label className="form-label-melk d-block" htmlFor={`field-${name}`}>
        {label}
        {optional && <span className="form-optional"> (optional)</span>}
      </label>
      {input}
      {error && <span className="invalid-feedback-melk">{error}</span>}
    </div>
  );

  return (
    <>
      <Seo
        title="Contact — MELKORAA"
        description="Discuss your project with MELKORAA. Reach us on WhatsApp, phone or email, or request a quote online."
      />

      <section className="page-hero">
        <div className="container-melk">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="display-1 mb-4" style={{ maxWidth: 760 }}>
              Discuss your project.
            </h1>
            <p className="lead-melk mb-4" style={{ maxWidth: 620 }}>
              Tell us what you are trying to build or fix, and we will come back with
              questions and a quote. The quickest way to reach us is WhatsApp.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-melk btn-melk-primary"
              >
                <WhatsAppIcon size={18} />
                Chat on WhatsApp
              </a>
              <a href={contactPhone.href} className="btn-melk btn-melk-outline">
                <Phone size={17} aria-hidden="true" />
                {contactPhone.display}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-label="Enquiry form">
        <div className="container-melk">
          <div className="row g-5">
            <div className="col-lg-7">
              <Reveal>
                <div className="contact-form-card">
                  {status === 'success' ? (
                    <div className="text-center py-5">
                      <CheckCircle2
                        size={48}
                        className="text-accent mb-4"
                        aria-hidden="true"
                      />
                      <h2 className="display-3 mb-3">
                        {delivery === 'endpoint' ? 'Enquiry received.' : 'Almost there.'}
                      </h2>
                      <p className="text-secondary-melk mb-4" style={{ maxWidth: 420, marginInline: 'auto' }}>
                        {delivery === 'endpoint' ? (
                          <>Thank you for reaching out. We will get back to you soon.</>
                        ) : (
                          <>
                            Your email app should have opened with your enquiry filled in —
                            press send there to reach us. If nothing opened, write to us at{' '}
                            <a href={`mailto:${contactEmail}`} className="text-accent">
                              {contactEmail}
                            </a>{' '}
                            or message us on{' '}
                            <a
                              href={whatsappLink()}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="text-accent"
                            >
                              WhatsApp
                            </a>
                            .
                          </>
                        )}
                      </p>
                      <button
                        type="button"
                        className="btn-melk btn-melk-outline"
                        onClick={() => setStatus('idle')}
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate>
                      <h2 className="display-3 mb-4">Request a quote</h2>
                      <div className="row g-4 mb-2">
                        {field(
                          'fullName',
                          'Your Name',
                          <input
                            id="field-fullName"
                            type="text"
                            autoComplete="name"
                            className={`form-control-melk${errors.fullName ? ' is-invalid' : ''}`}
                            placeholder="Your name"
                            value={form.fullName}
                            onChange={(e) => update('fullName', e.target.value)}
                            aria-invalid={Boolean(errors.fullName)}
                          />,
                          errors.fullName
                        )}
                        {field(
                          'company',
                          'Company',
                          <input
                            id="field-company"
                            type="text"
                            autoComplete="organization"
                            className="form-control-melk"
                            placeholder="Your company"
                            value={form.company}
                            onChange={(e) => update('company', e.target.value)}
                          />,
                          undefined,
                          true
                        )}
                        {field(
                          'email',
                          'Email',
                          <input
                            id="field-email"
                            type="email"
                            autoComplete="email"
                            className={`form-control-melk${errors.email ? ' is-invalid' : ''}`}
                            placeholder="you@company.com"
                            value={form.email}
                            onChange={(e) => update('email', e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                          />,
                          errors.email
                        )}
                        {field(
                          'phone',
                          'Phone / WhatsApp',
                          <input
                            id="field-phone"
                            type="tel"
                            autoComplete="tel"
                            className={`form-control-melk${errors.phone ? ' is-invalid' : ''}`}
                            placeholder="+91 98765 43210"
                            value={form.phone}
                            onChange={(e) => update('phone', e.target.value)}
                            aria-invalid={Boolean(errors.phone)}
                          />,
                          errors.phone
                        )}
                        {field(
                          'projectType',
                          'Project Type',
                          <select
                            id="field-projectType"
                            className="form-select-melk"
                            value={form.projectType}
                            onChange={(e) => update('projectType', e.target.value)}
                          >
                            <option value="">Select a project type</option>
                            {projectTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>,
                          undefined,
                          true
                        )}
                        {field(
                          'budget',
                          'Estimated Budget',
                          <select
                            id="field-budget"
                            className="form-select-melk"
                            value={form.budget}
                            onChange={(e) => update('budget', e.target.value)}
                          >
                            <option value="">Select a budget range</option>
                            {budgetRanges.map((range) => (
                              <option key={range} value={range}>
                                {range}
                              </option>
                            ))}
                          </select>,
                          undefined,
                          true
                        )}
                      </div>
                      <p className="text-secondary-melk small mb-4">
                        Give us an email or a phone number — whichever you prefer.
                      </p>

                      <div className="mb-4">
                        <label className="form-label-melk d-block" htmlFor="field-description">
                          About Your Project
                        </label>
                        <textarea
                          id="field-description"
                          className={`form-control-melk${errors.description ? ' is-invalid' : ''}`}
                          rows={5}
                          placeholder="What are you trying to build or solve?"
                          value={form.description}
                          onChange={(e) => update('description', e.target.value)}
                          aria-invalid={Boolean(errors.description)}
                        />
                        {errors.description && (
                          <span className="invalid-feedback-melk">{errors.description}</span>
                        )}
                      </div>

                      {status === 'error' && (
                        <div className="form-alert form-alert-error d-flex align-items-center gap-2 mb-4" role="alert">
                          <AlertCircle size={18} aria-hidden="true" />
                          <span>
                            Something went wrong sending your enquiry. Please try again,{' '}
                            <a
                              href={failedPayload ? buildWhatsappEnquiryLink(failedPayload) : whatsappLink()}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="text-accent"
                            >
                              send it on WhatsApp
                            </a>{' '}
                            or{' '}
                            <a
                              href={failedPayload ? buildMailtoLink(failedPayload) : `mailto:${contactEmail}`}
                              className="text-accent"
                            >
                              email it to {contactEmail}
                            </a>
                            .
                          </span>
                        </div>
                      )}

                      <div className="d-flex flex-wrap gap-3">
                        <button
                          type="submit"
                          className="btn-melk btn-melk-primary"
                          disabled={status === 'submitting'}
                        >
                          {status === 'submitting' ? (
                            <>
                              <span className="spinner-melk" aria-hidden="true" />
                              Sending…
                            </>
                          ) : (
                            <>
                              Request a Quote
                              <ArrowRight size={17} aria-hidden="true" />
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          className="btn-melk btn-melk-outline"
                          onClick={sendOnWhatsapp}
                        >
                          <WhatsAppIcon size={18} />
                          Send on WhatsApp
                        </button>
                      </div>
                      <p className="text-secondary-melk small mt-4 mb-0">
                        We use your details only to reply to your enquiry. See our{' '}
                        <Link to="/privacy" className="text-accent">
                          Privacy Policy
                        </Link>
                        .
                      </p>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

            <div className="col-lg-4 offset-lg-1">
              <Reveal delay={0.1}>
                <div className="card-melk mb-4">
                  <span className="tech-label d-block mb-3">Talk to us directly</span>
                  <ul className="contact-direct list-unstyled mb-0">
                    <li>
                      <a href={whatsappLink()} target="_blank" rel="noreferrer noopener">
                        <WhatsAppIcon size={18} />
                        <span>
                          <strong>WhatsApp</strong>
                          <small>{contactPhone.display}</small>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href={contactPhone.href}>
                        <Phone size={18} aria-hidden="true" />
                        <span>
                          <strong>Call</strong>
                          <small>{contactPhone.display}</small>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a href={`mailto:${contactEmail}`}>
                        <Mail size={18} aria-hidden="true" />
                        <span>
                          <strong>Email</strong>
                          <small>{contactEmail}</small>
                        </span>
                      </a>
                    </li>
                  </ul>
                  <p className="text-secondary-melk small mt-3 mb-0">
                    Serving {serviceCoverage}.
                  </p>
                </div>

                <h2 className="display-3 mb-3">What happens next</h2>
                <ul className="check-list mb-0">
                  <li>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>We review your enquiry and reply with initial questions.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>A short discussion to understand the requirement and constraints.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>A written quote covering scope, approach and timeline.</span>
                  </li>
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
