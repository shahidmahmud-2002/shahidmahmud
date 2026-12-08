import { Text, LocalNumber } from "@/components/Language";
import Link from "next/link";
import { ServiceDetails } from "./ServiceDetails";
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
import { Label, Portrait } from "./UI";
export function About() {
  return (
    <>
      <section id="about" className="shell block about split">
        <Portrait about />
        <div>
          <Label>
            <Text>About me</Text>
          </Label>
          <h2>
            <Text>Who I Am</Text>
          </h2>
          {about.map((p) => (
            <p key={p}>
              <Text>{p}</Text>
            </p>
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="shell block split">
          <div>
            <Label>
              <Text>My journey</Text>
            </Label>
            <h2>
              <Text>How It All Started</Text>
            </h2>
          </div>
          <ol className="timeline">
            {journey.map(([title, body], i) => (
              <li key={title}>
                <small>
                  <Text>STAGE</Text> <LocalNumber value={i + 1} padded />
                </small>
                <h3>
                  <Text>{title}</Text>
                </h3>
                {body.split("\n\n").map((p) => (
                  <p key={p}>
                    <Text>{p}</Text>
                  </p>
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
      <Label>
        <Text>Expertise</Text>
      </Label>
      <h2>
        <Text>What I Specialize In</Text>
      </h2>
      <div className="columns">
        {Object.entries(expertise).map(([name, items], index) => {
          const Icon =
            [AudioLines, ScanSearch, ChartNoAxesCombined][index] || AudioLines;
          return (
            <div key={name}>
              <Icon size={27} aria-hidden="true" />
              <h3>
                <Text>{name}</Text>
              </h3>
              <ul className="plain">
                {items.map((item) => (
                  <li key={item}>
                    <Text>{item}</Text>
                  </li>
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
          <Label>
            <Text>Services</Text>
          </Label>
          <h2>
            <Text>How I Can Help Your Business</Text>
          </h2>
          <p>
            <Text>
              I help businesses approach marketing with greater clarity, better
              strategies, and a stronger focus on measurable results.
            </Text>
          </p>
          <Link className="btn service-page-link" href="/services">
            <Text>Explore All Services</Text>{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div>
          {services.map((s, i) => (
            <details className="service" key={s.title} open={i === 0}>
              <summary>
                <small>
                  <LocalNumber value={i + 1} padded />
                </small>
                <h3>
                  <Text>{s.title}</Text>
                </h3>
                <Plus size={20} />
              </summary>
              <ServiceDetails service={s} />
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
        <Label>
          <Text>Global experience</Text>
        </Label>
        <h2>
          <Text>Experience Across Markets</Text>
        </h2>
        <p className="lead">
          <Text>
            Working across different markets has helped me understand how
            consumer behavior, competition, and marketing strategies vary
            between regions.
          </Text>
        </p>
        <ul className="markets">
          {markets.map((m) => (
            <li key={m}>
              <i />
              <Text>{m}</Text>
            </li>
          ))}
        </ul>
        <h3>
          <Text>Industries I&apos;ve Worked With</Text>
        </h3>
        <ul className="tags">
          {industries.map((i) => (
            <li key={i}>
              <Text>{i}</Text>
            </li>
          ))}
        </ul>
      </section>
      <section className="dark">
        <div className="shell block split">
          <div>
            <Label>
              <Text>My approach</Text>
            </Label>
            <h2>
              <Text>Business First.</Text>
              <br />
              <Text>Marketing Second.</Text>
            </h2>
            <p>
              <Text>{site.hero[1]}</Text>
            </p>
            <p>
              <Text>
                Before I start working on marketing, I focus on understanding
                the business itself. A strong strategy requires clarity about
                the business model, the customers, the challenges, and the
                objectives.
              </Text>
            </p>
          </div>
          <div>
            {steps.map(([title, body], i) => (
              <div className="step" key={title}>
                <small>
                  <LocalNumber value={i + 1} padded />
                </small>
                <div>
                  <h3>
                    <Text>{title}</Text>
                  </h3>
                  <p>
                    <Text>{body}</Text>
                  </p>
                </div>
              </div>
            ))}
            <p>
              <Text>
                My goal is to give business owners greater confidence in their
                marketing decisions, allowing them to focus more on running and
                growing their businesses.
              </Text>
            </p>
          </div>
        </div>
      </section>
      <section
        className="shell block philosophy"
        aria-labelledby="philosophy-label"
      >
        <ArrowUpRight aria-hidden="true" />
        <span id="philosophy-label" className="sr-only">
          <Text>Marketing philosophy</Text>
        </span>
        <blockquote>
          <Text>
            “Marketing is not just about running ads. It&apos;s about
            understanding people, solving business problems, and driving
            measurable growth.”
          </Text>
          <cite>
            <Text>— Shahid Mahmud</Text>
          </cite>
        </blockquote>
      </section>
    </>
  );
}
