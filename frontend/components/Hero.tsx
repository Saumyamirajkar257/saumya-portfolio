import { ArrowDown, ArrowUpRight, MapPin, Mouse } from "lucide-react";
import AskButton from "./AskButton";
import { github, email } from "@/lib/profile";
export default function Hero() {
  return (
    <section className="hero" id="home" data-nav="home" aria-label="Introduction">
      <div className="wrap">
        <div className="poster">
          <div className="art" aria-hidden="true">
            <svg className="contours" viewBox="0 0 800 800" fill="none">
              {Array.from({ length: 29 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="423"
                  cy="409"
                  rx={290 + i * 6.4}
                  ry={289 - i * 3.95}
                  transform={"rotate(" + (-39 + i * 0.5) + " 423 409)"}
                  stroke="currentColor"
                  strokeWidth=".85"
                />
              ))}
            </svg>
            <img
              fetchPriority="high"
              src="/portrait-768.webp"
              srcSet="/portrait-384.webp 384w, /portrait-768.webp 768w"
              sizes="(max-width: 680px) 90vw, 50vw"
              alt=""
              width="768"
              height="1024"
            />
            <svg className="orbit" viewBox="0 0 800 800" fill="none">
              <path d="M 40 595 C -62 790 885 353 789 188" stroke="#ff642e" strokeWidth="1.35" />
              <g stroke="#ff642e" strokeWidth="2">
                <path d="M116 225h16m-8-8v16M699 512h16m-8-8v16" />
              </g>
              <circle cx="202" cy="615" r="6" fill="#ff642e" />
            </svg>
          </div>
          <div className="intro">
            <p className="label">
              <span /> Computer Engineering &amp; IoT
            </p>
            <h1>
              Saumya
              <br />
              Mirajkar<span aria-hidden="true">.</span>
            </h1>
            <p className="lead">
              I build full-stack web apps and embedded systems, from invoicing tools to sensor-driven
              hardware.
            </p>
            <div className="cta">
              <a className="button" href="#projects">
                Explore work <ArrowDown size={19} />
              </a>
              <AskButton />
            </div>
          </div>
        </div>
        <div className="heroFoot">
          <span>
            <MapPin size={16} /> Pune, India
          </span>
          <a href="#projects">
            <Mouse size={16} /> Scroll to explore
          </a>
          <div>
            <a href={github}>
              GitHub <ArrowUpRight size={15} />
            </a>
            <a href={"mailto:" + email}>
              Email <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
