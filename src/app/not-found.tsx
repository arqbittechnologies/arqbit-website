import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="panel panel-white" style={{ textAlign: 'center', paddingBlock: '4rem' }}>
      <h1>Page Not Found</h1>
      <p style={{ marginBlock: '1rem' }}>
        The page you requested could not be found.
      </p>
      <Link href="/" className="btn btn-dark">
        <span>Back to Home</span>
        <span className="btn-arrow" aria-hidden="true">
          ↗
        </span>
      </Link>
    </section>
  );
}
