import { contactEmail, whatsappLink } from '@/data/content';

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

/** How the enquiry was delivered: posted to a form endpoint, or handed to the visitor's email app. */
export type DeliveryMethod = 'endpoint' | 'email';

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

/**
 * Optional form endpoint that accepts a JSON POST. Set it in `.env` as:
 *
 *   VITE_ENQUIRY_ENDPOINT=https://api.web3forms.com/submit
 *   VITE_WEB3FORMS_KEY=your-access-key        (only for Web3Forms)
 *
 * Formspree / Getform / your own API work too: set only the endpoint.
 * When no endpoint is set, the enquiry opens in the visitor's email app,
 * pre-filled and addressed to `contactEmail`, so no enquiry is silently lost.
 */
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

function subjectFor(payload: EnquiryPayload): string {
  return `Project enquiry — ${payload.company || payload.fullName}`;
}

function summaryLines(payload: EnquiryPayload): string[] {
  return [
    `Name: ${payload.fullName}`,
    payload.email && `Email: ${payload.email}`,
    payload.phone && `Phone: ${payload.phone}`,
    payload.company && `Company: ${payload.company}`,
    payload.projectType && `Project type: ${payload.projectType}`,
    payload.budget && `Budget: ${payload.budget}`,
  ].filter(Boolean) as string[];
}

export function buildMailtoLink(payload: EnquiryPayload): string {
  const body = [...summaryLines(payload), '', payload.description].join('\n');
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subjectFor(payload))}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsappEnquiryLink(payload: EnquiryPayload): string {
  const message = [
    "Hi, I'd like to discuss a software development project with MELKORAA.",
    '',
    ...summaryLines(payload),
    '',
    payload.description,
  ].join('\n');
  return whatsappLink(message);
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<DeliveryMethod> {
  if (!ENDPOINT) {
    window.location.href = buildMailtoLink(payload);
    return 'email';
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...(WEB3FORMS_KEY ? { access_key: WEB3FORMS_KEY, from_name: 'MELKORAA website' } : {}),
      ...payload,
      subject: subjectFor(payload),
      _subject: subjectFor(payload),
      _replyto: payload.email,
    }),
  });
  if (!response.ok) throw new Error(`Enquiry request failed (${response.status})`);
  return 'endpoint';
}
