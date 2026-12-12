import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found — MELKORAA"
        description="The page you are looking for does not exist."
        noIndex
      />
      <section className="section d-flex align-items-center" style={{ minHeight: '80vh', paddingTop: 160 }}>
        <div className="container-melk text-center">
          <p className="eyebrow">Error 404</p>
          <h1 className="display-1 mb-4">This page doesn't exist.</h1>
          <p className="lead-melk mb-5" style={{ maxWidth: 460, marginInline: 'auto' }}>
            The link may be outdated or the page may have moved. Let's get you back on
            track.
          </p>
          <Link to="/" className="btn-melk btn-melk-primary">
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
