import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { projectPath, projects, type Project } from "@/lib/projects";

function Spotlight({ project: p }: { project: Project }) {
  const invoice = p.slug === "autoinvoice";
  const shots = p.gallery!;
  return (
    <article className={"spot " + p.slug} id={p.slug}>
      <a
        className="stage"
        href={projectPath(p)}
        aria-label={"View " + p.title + " case study"}
        tabIndex={-1}
      >
        <img
          className="desktopShot"
          loading="lazy"
          decoding="async"
          src={"/projects/" + shots[0].src + ".webp"}
          srcSet={
            "/projects/" +
            shots[0].src +
            "-small.webp 770w, /projects/" +
            shots[0].src +
            ".webp 1440w"
          }
          sizes="(max-width: 800px) 77vw, 45vw"
          alt={shots[0].alt}
          width="1440"
          height={invoice ? 960 : 900}
        />
        {invoice ? (
          <div className="paperProof">
            <img
              loading="lazy"
              alt="Issued invoice proof"
              src="/projects/receipt-small.webp"
              width="770"
              height="513"
            />
          </div>
        ) : (
          <img
            className="phoneShot"
            loading="lazy"
            src="/projects/wallet-mini.webp"
            srcSet="/projects/wallet-mini.webp 220w, /projects/wallet-phone.webp 390w"
            sizes="(max-width: 800px) 21vw, 12vw"
            alt={shots[1].alt}
            width="390"
            height="844"
          />
        )}
      </a>
      <div className="spotText">
        <span className="mono">{invoice ? p.status : "Published · Personal finance"}</span>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <span className="stack">
          {(invoice ? ["React", "Express", "jsPDF"] : ["JavaScript", "IndexedDB", "Firebase"]).join(
            " / ",
          )}
        </span>
        <div className="cta">
          <a
            className="project button"
            href={projectPath(p)}
            aria-label={"Read " + p.title + " case study"}
          >
            Case study <ArrowUpRight size={18} />
          </a>
          {p.demo ? (
            <a href={p.demo} rel="noreferrer" target="_blank">
              Live app <ArrowUpRight size={16} />
            </a>
          ) : (
            <a href={projectPath(p) + "#lab"}>
              Try the demo <ArrowDownRight size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
export default function Work() {
  return (
    <section id="projects" data-nav="projects" className="paper">
      <div className="wrap exhibition">
        <div className="workHeading">
          <h2>
            Selected work<span>.</span>
          </h2>
          <nav aria-label="Work index">
            <a href="#autoinvoice">AutoInvoice</a>
            <a href="#spider-wallet">Spider-Wallet</a>
            <a href="#archive">
              More projects <ArrowDownRight size={16} />
            </a>
          </nav>
        </div>
        {projects
          .filter((p) => p.gallery)
          .map((p) => (
            <Spotlight key={p.slug} project={p} />
          ))}
        <div id="archive">
          {projects
            .filter((p) => !p.gallery)
            .map((p) => (
              <a className="project compact" key={p.slug} href={projectPath(p)}>
                <div className="thumb">
                  <img
                    src={p.image?.src || "/projects/portfolio-thumb.webp"}
                    alt=""
                    loading="lazy"
                    width={240}
                    height={135}
                  />
                </div>
                <div>
                  <span className="mono">
                    {p.lab === "rain" ? "Arduino prototype" : p.field + " · " + p.status}
                  </span>
                  <h3>{p.title}</h3>
                </div>
                <p>{p.summary}</p>
                <ArrowUpRight />
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
