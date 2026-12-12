import Seo from '@/components/Seo';
import { contactEmail } from '@/data/content';

const lastUpdated = '12 December 2026';

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy — MELKORAA"
        description="How MELKORAA collects and uses the personal information you share through this website."
      />

      <section className="page-hero">
        <div className="container-melk">
          <p className="eyebrow">Legal</p>
          <h1 className="display-1 mb-3">Privacy Policy</h1>
          <p className="text-secondary-melk mb-0">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-melk">
          <div className="legal-content" style={{ maxWidth: 760 }}>
            <p className="lead-melk">
              This policy explains what personal information MELKORAA collects through
              melkoraa.in, why, and what you can ask us to do with it.
            </p>

            <h2>What we collect</h2>
            <p>
              Only what you choose to send us when you contact us through the enquiry form,
              WhatsApp, phone or email: your name, email address, phone number, company
              name, and the details of your project.
            </p>
            <p>
              This website does not currently use analytics, advertising or tracking
              cookies. Our hosting provider may keep standard technical logs (such as IP
              address and browser type) to run and secure the site, and the site loads
              fonts from Google Fonts.
            </p>

            <h2>How we use it</h2>
            <ul>
              <li>To reply to your enquiry and discuss your project.</li>
              <li>To prepare a quote or proposal you have asked for.</li>
              <li>To keep a record of our conversation with you.</li>
            </ul>
            <p>
              We do not sell your information, and we do not add you to marketing lists
              without your permission.
            </p>

            <h2>Who else handles it</h2>
            <p>
              Messages you send on WhatsApp are handled by WhatsApp (Meta), and emails by our
              email provider, under their own privacy policies. If an online form service
              is used to deliver enquiries to us, it processes your form details only to
              pass them on.
            </p>

            <h2>How long we keep it</h2>
            <p>
              We keep enquiry details for as long as needed to respond and for a reasonable
              period afterwards for our records, unless you ask us to delete them sooner.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask us to show you, correct or delete the personal information we hold
              about you, or withdraw your consent to us using it, in line with India's
              Digital Personal Data Protection Act, 2023. Write to{' '}
              <a href={`mailto:${contactEmail}`} className="text-accent">
                {contactEmail}
              </a>{' '}
              and we will respond promptly.
            </p>

            <h2>Changes</h2>
            <p className="mb-0">
              If we change this policy, we will update it on this page with a new date.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
