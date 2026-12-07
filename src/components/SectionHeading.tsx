interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`mb-5 ${alignment}`} style={{ maxWidth: 720 }}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="display-2 mb-3">{title}</h2>
      {description && <p className="lead-melk mb-0">{description}</p>}
    </div>
  );
}
