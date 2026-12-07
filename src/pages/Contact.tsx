import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import Seo from '@/components/Seo';
import Reveal from '@/components/Reveal';
import { projectTypes, budgetRanges, contactEmail } from '@/data/content';
import { submitEnquiry } from '@/services/enquiryService';
import type { EnquiryPayload, SubmitStatus } from '@/services/enquiryService';

interface FormState {
  fullName: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

const initialForm: FormState = {
  fullName: '',
  email: '',
  company: '',
  projectType: '',
  budget: '',
  description: '',
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!form.email.trim()) {
    errors.email = 'Please enter your business email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.company.trim()) errors.company = 'Please enter your company name.';
  if (!form.projectType) errors.projectType = 'Please select a project type.';
  if (!form.budget) errors.budget = 'Please select an estimated budget.';
  if (form.description.trim().length < 20) {
    errors.description = 'Please describe your project in at least 20 characters.';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus('submitting');
    try {
      await submitEnquiry(form as EnquiryPayload);
      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
    }
  };

  const field = (
    name: keyof FormState,
    label: string,
    input: React.ReactNode,
    error?: string
  ) => (
    <div className="col-md-6">
      <label className="form-label-melk d-block" htmlFor={`field-${name}`}>
        {label}
      </label>
      {input}
      {error && <span className="invalid-feedback-melk">{error}</span>}
    </div>
  );

  return (
    <>
      <Seo
        title="Contact — MELKORAA"
        description="Start a project with MELKORAA. Tell us about your software engineering challenge."
      />

      <section className="page-hero">
        <div className="container-melk">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1 className="display-1 mb-4" style={{ maxWidth: 760 }}>
              Have a challenge worth solving?
            </h1>
            <p className="lead-melk mb-0" style={{ maxWidth: 620 }}>
              Tell us what you are trying to build or fix. We reply to every serious
              enquiry, usually within two business days.
            </p>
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
                      <h2 className="display-3 mb-3">Enquiry received.</h2>
                      <p className="text-secondary-melk mb-4" style={{ maxWidth: 420, marginInline: 'auto' }}>
                        Thank you for reaching out. Your enquiry has been prepared and
                        we will get back to you shortly.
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
                      <div className="row g-4 mb-2">
                        {field(
                          'fullName',
                          'Full Name',
                          <input
                            id="field-fullName"
                            type="text"
                            className={`form-control-melk${errors.fullName ? ' is-invalid' : ''}`}
                            placeholder="Your name"
                            value={form.fullName}
                            onChange={(e) => update('fullName', e.target.value)}
                            aria-invalid={Boolean(errors.fullName)}
                          />,
                          errors.fullName
                        )}
                        {field(
                          'email',
                          'Business Email',
                          <input
                            id="field-email"
                            type="email"
                            className={`form-control-melk${errors.email ? ' is-invalid' : ''}`}
                            placeholder="you@company.com"
                            value={form.email}
                            onChange={(e) => update('email', e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                          />,
                          errors.email
                        )}
                        {field(
                          'company',
                          'Company Name',
                          <input
                            id="field-company"
                            type="text"
                            className={`form-control-melk${errors.company ? ' is-invalid' : ''}`}
                            placeholder="Your company"
                            value={form.company}
                            onChange={(e) => update('company', e.target.value)}
                            aria-invalid={Boolean(errors.company)}
                          />,
                          errors.company
                        )}
                        {field(
                          'projectType',
                          'Project Type',
                          <select
                            id="field-projectType"
                            className={`form-select-melk${errors.projectType ? ' is-invalid' : ''}`}
                            value={form.projectType}
                            onChange={(e) => update('projectType', e.target.value)}
                            aria-invalid={Boolean(errors.projectType)}
                          >
                            <option value="">Select a project type</option>
                            {projectTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>,
                          errors.projectType
                        )}
                        {field(
                          'budget',
                          'Estimated Budget',
                          <select
                            id="field-budget"
                            className={`form-select-melk${errors.budget ? ' is-invalid' : ''}`}
                            value={form.budget}
                            onChange={(e) => update('budget', e.target.value)}
                            aria-invalid={Boolean(errors.budget)}
                          >
                            <option value="">Select a budget range</option>
                            {budgetRanges.map((range) => (
                              <option key={range} value={range}>
                                {range}
                              </option>
                            ))}
                          </select>,
                          errors.budget
                        )}
                      </div>

                      <div className="mb-4">
                        <label className="form-label-melk d-block" htmlFor="field-description">
                          Project Description
                        </label>
                        <textarea
                          id="field-description"
                          className={`form-control-melk${errors.description ? ' is-invalid' : ''}`}
                          rows={6}
                          placeholder="What are you trying to build or solve? What does success look like?"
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
                          Something went wrong sending your enquiry. Please try again, or
                          email us directly at {contactEmail}.
                        </div>
                      )}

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
                            Send Enquiry
                            <ArrowRight size={17} aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

            <div className="col-lg-4 offset-lg-1">
              <Reveal delay={0.1}>
                <h2 className="display-3 mb-3">What happens next</h2>
                <ul className="check-list mb-5">
                  <li>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>We review your enquiry and reply with initial questions or a call proposal.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>A short discovery conversation to understand the requirement and constraints.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>A written proposal covering scope, approach, timeline and budget.</span>
                  </li>
                </ul>
                <div className="card-melk">
                  <span className="tech-label d-block mb-3">Prefer email?</span>
                  <p className="text-secondary-melk mb-0" style={{ fontSize: '0.925rem' }}>
                    Write to us directly at{' '}
                    <a href={`mailto:${contactEmail}`} className="text-accent">
                      {contactEmail}
                    </a>{' '}
                    with a short description of your project.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
