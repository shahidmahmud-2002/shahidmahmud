import {
  ArrowUpRight,
  Plus,
  AudioLines,
  ScanSearch,
  ChartNoAxesCombined,
} from "lucide-react";
import {
  about,
  journey,
  expertise,
  services,
  markets,
  industries,
  process as steps,
} from "@/data/profile";
import { site } from "@/config/site";
import { Label, Meeting, Portrait } from "./UI";
export function About() {
  return (
    <>
      <section id="about" className="shell block about split">
        <Portrait about />
        <div>
          <Label>About me</Label>
          <h2>Who I Am</h2>
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="shell block split">
          <div>
            <Label>My journey</Label>
            <h2>How It All Started</h2>
          </div>
          <ol className="timeline">
            {journey.map(([title, body], i) => (
              <li key={title}>
                <small>STAGE 0{i + 1}</small>
                <h3>{title}</h3>
                {body.split("\n\n").map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
export function Expertise() {
  return (
    <section id="expertise" className="shell block">
      <Label>Expertise</Label>
      <h2>What I Specialize In</h2>
      <div className="columns">
        {Object.entries(expertise).map(([name, items], index) => {
          const Icon =
            [AudioLines, ScanSearch, ChartNoAxesCombined][index] || AudioLines;
          return (
            <div key={name}>
              <Icon size={27} aria-hidden="true" />
              <h3>{name}</h3>
              <ul className="plain">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
export function Services() {
  return (
    <section id="services" className="tint">
      <div className="shell block split">
        <div>
          <Label>Services</Label>
          <h2>How I Can Help Your Business</h2>
          <p>
            I help businesses approach marketing with greater clarity, better
            strategies, and a stronger focus on measurable results.
          </p>
          <Meeting />
        </div>
        <div>
          {services.map((s, i) => (
            <details className="service" key={s.title} open={i === 0}>
              <summary>
                <small>0{i + 1}</small>
                <h3>{s.title}</h3>
                <Plus size={20} />
              </summary>
              <p>{s.body}</p>
              <ul className="tags">
                {s.areas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <a
                className="service-inquiry"
                href={
                  site.links.whatsapp +
                  "?text=" +
                  encodeURIComponent(
                    "Hi Shahid, I’d like to discuss " +
                      s.title +
                      " for my business.",
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
                data-event="whatsapp_click"
              >
                Discuss on WhatsApp{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Work({ hasCases }: { hasCases: boolean }) {
  return (
    <>
      <section id={hasCases ? undefined : "work"} className="shell block">
        <Label>Global experience</Label>
        <h2>Experience Across Markets</h2>
        <p className="lead">
          Working across different markets has helped me understand how consumer
          behavior, competition, and marketing strategies vary between regions.
        </p>
        <ul className="markets">
          {markets.map((m) => (
            <li key={m}>
              <i />
              {m}
            </li>
          ))}
        </ul>
        <h3>Industries I&apos;ve Worked With</h3>
        <ul className="tags">
          {industries.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </section>
      <section className="dark">
        <div className="shell block split">
          <div>
            <Label>My approach</Label>
            <h2>
              Business First.
              <br />
              Marketing Second.
            </h2>
            <p>{site.hero[1]}</p>
            <p>
              Before I start working on marketing, I focus on understanding the
              business itself. A strong strategy requires clarity about the
              business model, the customers, the challenges, and the objectives.
            </p>
          </div>
          <div>
            {steps.map(([title, body], i) => (
              <div className="step" key={title}>
                <small>0{i + 1}</small>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
            <p>
              My goal is to give business owners greater confidence in their
              marketing decisions, allowing them to focus more on running and
              growing their businesses.
            </p>
          </div>
        </div>
      </section>
      <section
        className="shell block philosophy"
        aria-label="Marketing philosophy"
      >
        <ArrowUpRight aria-hidden="true" />
        <blockquote>
          “Marketing is not just about running ads. It&apos;s about
          understanding people, solving business problems, and driving
          measurable growth.”<cite>— Shahid Mahmud</cite>
        </blockquote>
      </section>
    </>
  );
}
