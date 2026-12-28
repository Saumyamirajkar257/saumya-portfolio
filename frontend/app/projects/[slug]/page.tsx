import { notFound } from "next/navigation";
import { projects, projectPath } from "@/lib/projects";
import { meta, site } from "@/lib/site";
import Share from "@/components/Share";
import Lab from "@/components/Lab";
import Gallery from "@/components/Gallery";
import AskButton from "@/components/AskButton";
import { ArrowLeft, ArrowUpRight, ArrowRight, ArrowDown } from "lucide-react";

type Route = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
async function project({ params }: Route) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Route) {
  const p = await project(props);
  return meta(projectPath(p), p.title, p.summary);
}
export default async function Study(props: Route) {
  const p = await project(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const url = site + projectPath(p);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.summary,
    url,
    author: { "@type": "Person", name: "Saumya Mirajkar", url: site },
    keywords: p.stack,
    image: url + ".jpg",
  };
  return (
    <article className={"wrap study " + p.slug}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }}
      />
      <div className="row">
        <a href="/#projects">
          <ArrowLeft size={18} /> All projects
        </a>
        <Share url={url} />
      </div>
      <div className="titleBlock">
        <span className="label">
          <span />
          {p.field} / {p.status}
        </span>
        <h1>{p.title}</h1>
        <p>{p.summary}</p>
        <div className="cta">
          {p.demo && (
            <a
              className="button"
              href={p.demo}
              target={p.demo === "/" ? undefined : "_blank"}
              rel="noreferrer"
            >
              {p.demo === "/" ? "View homepage" : "Open live app"}
              <ArrowUpRight size={17} />
            </a>
          )}
          {p.lab && (
            <a className={"tryLab " + (!p.demo ? "button" : "")} href="#lab">
              {p.lab === "rain"
                ? "Adjust the sensor"
                : p.lab === "transfer"
                  ? "Try a transfer"
                  : "Try receipt review"}{" "}
              <ArrowDown size={17} />
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={17} />
            </a>
          )}
          {p.image && (
            <a href="#system">
              Explore the design <ArrowDown size={17} />
            </a>
          )}
        </div>
      </div>
      {p.gallery && <Gallery shots={p.gallery} />}
      {p.image && (
        <figure>
          <img
            src={p.image.src}
            alt={p.image.alt}
            width={p.slug === "lifetrackr" ? 800 : 1200}
            height={p.slug === "lifetrackr" ? 500 : 675}
          />
          <figcaption className="mono">{p.image.caption}</figcaption>
        </figure>
      )}
      {p.slug === "portfolio" && (
        <section className="specimen paper">
          <h2>Type &amp; colour</h2>
          <strong>
            Saumya<span>.</span>
          </strong>
          <p>Anton sets the headlines. DM Sans carries the story.</p>
          <div className="mono">IBM Plex Mono / 0123456789</div>
          <div className="inks">
            <span>Carbon #101010</span>
            <span>Ember #ED603A</span>
            <span>Paper #F0EEE7</span>
          </div>
        </section>
      )}
      <dl>
        <div>
          <dt>My role</dt>
          <dd>{p.role}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>{p.stack.join(" · ")}</dd>
        </div>
      </dl>
      <section className="split section">
        <h2>{p.question}</h2>
        <p>{p.problem}</p>
      </section>
      {p.lab && <Lab kind={p.lab} />}
      <section className="architecture section" id="system">
        <h2>
          {p.lab === "rain"
            ? "Inside the control loop"
            : p.slug === "lifetrackr"
              ? "A day in LifeTrackr"
              : p.slug === "portfolio"
                ? "From source to screen"
                : p.lab === "payment"
                  ? "From draft to ledger"
                  : "From entry to sync"}
        </h2>
        <div className="flow mono">
          {p.route.map((item, i) => (
            <span key={item}>
              {i > 0 && <ArrowRight size={20} />}
              {item}
            </span>
          ))}
        </div>
        <ol>
          {p.steps.map(([action, body]) => (
            <li key={action}>
              <h3>{action}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>
      {p.slug === "portfolio" && (
        <section className="split section">
          <h2>Try the local guide</h2>
          <div>
            <p>
              Ask “Which projects use React?” The guide looks for a skill in the published project
              stacks and returns the matching work. Search gives title matches more weight than body
              text. Both run in this browser.
            </p>
            <AskButton />
          </div>
        </section>
      )}
      <section className="split section notes">
        <h2>Engineering notes</h2>
        <div>
          {Object.entries({
            "Design decision": p.decision,
            "Security & safety": p.safety,
            Testing: p.testing,
            "What works": p.result,
            "Next step": p.next,
          }).map(([title, body]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <aside className="sources">
        <p>{p.evidence}</p>
      </aside>
      <a href={projectPath(next)} className="nextProject">
        Next · {next.title}
        <ArrowRight />
      </a>
    </article>
  );
}
