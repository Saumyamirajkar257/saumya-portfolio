"use client";
export default function ErrorPage({ reset }) {
  return (
    <section className="wrap section">
      <h1>Page unavailable</h1>
      <p>Check your connection and try again.</p>
      <div className="cta">
        <button className="button" onClick={reset}>
          Try again
        </button>
        <a href="/">Return home</a>
      </div>
    </section>
  );
}
