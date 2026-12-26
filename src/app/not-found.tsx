import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap hero">
      <p className="eyebrow">404</p>
      <h1>This page does not exist.</h1>
      <p className="lead">The address may be mistyped, or the page has moved.</p>
      <div className="actions"><Link className="button primary" href="/">Go to the home page</Link></div>
    </section>
  );
}
