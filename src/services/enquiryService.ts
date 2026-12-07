export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface EnquiryPayload {
  fullName: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

/**
 * Placeholder for the enquiry API.
 *
 * No backend is currently connected: submissions are not stored or emailed
 * anywhere yet. Replace the resolved Promise below with a real request, e.g.:
 *
 *   const response = await fetch('/api/enquiries', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload),
 *   });
 *   if (!response.ok) throw new Error('Request failed');
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  void payload;
}
