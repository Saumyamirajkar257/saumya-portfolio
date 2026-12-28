export const metadata = { title: "Page not found", robots: { index: false } };
export default function Missing() {
  return (
    <section className="wrap section">
      <p className="label">
        <span />
        Error 404
      </p>
      <h1>Page not found</h1>
      <a href="/#projects" className="lineLink">
        Explore the projects
      </a>
    </section>
  );
}
