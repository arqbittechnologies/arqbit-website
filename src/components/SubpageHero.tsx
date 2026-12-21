import Link from 'next/link';

interface SubpageAction {
  label: string;
  href: string;
  variant: 'purple' | 'dark-outline';
}

interface SubpageHeroProps {
  pill: string;
  titlePrefix: string;
  titleAccent: string;
  lead: string;
  actions?: SubpageAction[];
}

export function SubpageHero({
  pill,
  titlePrefix,
  titleAccent,
  lead,
  actions,
}: SubpageHeroProps) {
  return (
    <section
      className="panel panel-dark subpage-hero"
      aria-labelledby="subpage-heading"
    >
      <span className="section-pill">{pill}</span>
      <h1 id="subpage-heading">
        {titlePrefix}{' '}
        <span className="accent-lavender bold-italic">{titleAccent}</span>
      </h1>
      <p className="hero-lead">{lead}</p>
      {actions && actions.length > 0 && (
        <div className="subpage-actions">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={`btn btn-${action.variant} btn--compact`}
            >
              <span>{action.label}</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
