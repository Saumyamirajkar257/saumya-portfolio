import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Archive from "@/components/Archive";
import Contact from "@/components/Contact";
import Skills from "@/components/Skills";
import { site, meta } from "@/lib/site";
import { github, dates, contribution, skills, education, email, school } from "@/lib/profile";
import { ArrowUpRight } from "lucide-react";

export const metadata = meta(
  "/",
  "Software & IoT Portfolio",
  "Explore Saumya Mirajkar’s full-stack projects, sensor prototypes and engineering experience in Pune, India.",
);
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Saumya Mirajkar",
            url: site,
            sameAs: [github],
            knowsAbout: skills,
            jobTitle: "Computer Engineering & IoT student",
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <Hero />
      <Work />
      <section id="about" data-nav="about" className="paper">
        <div className="wrap split section">
          <h2 className="label">
            <span />
            About me
          </h2>
          <div>
            <p className="statement">I follow the signal from input to outcome.</p>
            <p>
              In Pune, I study computer engineering and IoT. My projects often start with a small
              question. How does a wiper know when to start? When does an invoice actually count as
              paid?
            </p>
            <p>
              I trace the signal or transaction from the first input to the final action. That
              shapes the code I write in C++ and JavaScript, and how I think about automation. I’m
              also exploring AI through Python coursework and building search tools that show the
              sources behind their answers.
            </p>
            <a className="lineLink" href="/resume">
              Professional summary <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
      <div className="wrap">
        <Skills />
        <section id="experience" data-nav="experience" className="section split">
          <h2 className="label">
            <span />
            Experience
          </h2>
          <div>
            <span className="mono">{dates} · Pune</span>
            <h3>Web Development Intern</h3>
            <strong>Big Bang Tech Solutions Pvt. Ltd.</strong>
            <p>{contribution}</p>
            <p>
              The editor and the downloaded document need to agree even when a product price
              changes. AutoInvoice keeps a snapshot of the issued bill so both views can use the
              same values.
            </p>
            <a className="lineLink" href="/projects/autoinvoice">
              See the invoice workflow <ArrowUpRight size={18} />
            </a>
            <div id="education">
              <h3>Education</h3>
              <p>{education}</p>
              <p>{school}</p>
              <a href="#certifications" className="lineLink">
                Credentials <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
        <Archive />
      </div>
      <section id="contact" data-nav="contact" className="contact">
        <div className="wrap section">
          <div>
            <p className="label">
              <span />
              Contact
            </p>
            <h2>
              Get in touch<span>.</span>
            </h2>
            <p>
              Have an internship or a project in mind? Tell me what you’re building and where I
              could help.
            </p>
            <a className="lineLink" href={"mailto:" + email}>
              {email} <ArrowUpRight size={20} />
            </a>
            <br />
            <a className="lineLink" href={github}>
              GitHub <ArrowUpRight size={18} />
            </a>
          </div>
          <Contact />
        </div>
      </section>
    </>
  );
}
