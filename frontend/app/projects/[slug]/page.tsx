import { notFound } from "next/navigation";
import { projects, projectPath } from "@/lib/projects";
import { meta, site } from "@/lib/site";
import Share from "@/components/Share";
import Lab from "@/components/Lab";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";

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
    image: site + (p.image?.src || "/share.jpg"),
  };
  return (
    <article className="wrap study">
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
      </div>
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
      {p.image && (
        <figure>
          <img src={p.image.src} alt={p.image.alt} />
          <figcaption className="mono">{p.image.caption}</figcaption>
        </figure>
      )}
      <section className="split section">
        <h2>The problem</h2>
        <p>{p.problem}</p>
      </section>
      <section className="architecture section">
        <h2>How it works</h2>
        <ol>
          {p.steps.map(([action, body], i) => (
            <li key={action}>
              <span className="num">0{i + 1}</span>
              <h3>{action}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        {p.lab && <Lab kind={p.lab} />}
      </section>
      {Object.entries({
        "Design decision": p.decision,
        "Security & safety": p.safety,
        Testing: p.testing,
        "What works": p.result,
        "Next step": p.next,
      }).map(([title, body]) => (
        <section className="split section" key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <aside className="sources">
        <p>{p.evidence}</p>
        {p.repo && (
          <a href={p.repo} rel="noopener noreferrer" target="_blank">
            Source on GitHub <ArrowUpRight size={18} />
          </a>
        )}
        {p.demo && (
          <a href={p.demo} rel="noopener noreferrer">
            Visit project <ArrowUpRight size={18} />
          </a>
        )}
      </aside>
      <a href={projectPath(next)} className="nextProject">
        Next · {next.title}
        <ArrowRight />
      </a>
    </article>
  );
}
