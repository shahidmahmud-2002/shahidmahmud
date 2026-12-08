import { Text } from "@/components/Language";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Video, Play } from "lucide-react";
import {
  caseStudies,
  categories,
  insights,
  ventures,
  type Study,
} from "@/data/publishing";
import { site } from "@/config/site";
import { Label } from "./UI";
import { Lightbox } from "./Lightbox";
const fields: Partial<Record<keyof Study, string>> = {
  industry: "Industry",
  market: "Market",
  platform: "Advertising platform",
  challenge: "Business challenge",
  objective: "Campaign objective",
  strategy: "Strategy",
  spend: "Ad spend",
  revenue: "Revenue",
  roas: "ROAS",
  costPerResult: "Cost per result",
  period: "Campaign period",
  learnings: "Key learnings",
};
export function Cases() {
  if (!site.features.caseStudies || !caseStudies.length) return null;
  return (
    <section id="work" className="shell block">
      <Label>
        <Text>Selected work</Text>
      </Label>
      <h2>
        <Text>Results Through Real Experience</Text>
      </h2>
      <p>
        <Text>
          A selection of marketing campaigns and business growth projects across
          different industries and markets.
        </Text>
      </p>
      {caseStudies.map((s) => (
        <article key={s.title}>
          <h3>
            <Text>{s.title}</Text>
          </h3>
          <dl>
            {Object.entries(fields).map(([k, label]) => {
              const v = s[k as keyof Study];
              return typeof v === "string" && v ? (
                <div key={k}>
                  <dt>
                    <Text>{label}</Text>
                  </dt>
                  <dd>
                    <Text>{v}</Text>
                  </dd>
                </div>
              ) : null;
            })}
          </dl>
          {s.screenshot && <Lightbox picture={s.screenshot} />}
        </article>
      ))}
    </section>
  );
}
export function Ventures() {
  return (
    <section className="ventures-section">
      <div className="shell block split">
        <div>
          <Label>
            <Text>My ventures</Text>
          </Label>
          <h2>
            <Text>What I&apos;m Building</Text>
          </h2>
        </div>
        <div>
          {ventures
            .slice(0, site.features.additionalVentures ? undefined : 1)
            .map((v) => (
              <article className="venture" key={v.title}>
                <small>
                  <Text>{v.role}</Text> · <Text>{v.category}</Text>
                </small>
                <h3>
                  <Text>{v.title}</Text>
                  <span>.</span>
                </h3>
                {v.paragraphs.map((p) => (
                  <p key={p}>
                    <Text>{p}</Text>
                  </p>
                ))}
                <ul className="tags">
                  {v.areas.map((a) => (
                    <li key={a}>
                      <Text>{a}</Text>
                    </li>
                  ))}
                </ul>
                {v.url && (
                  <a
                    className="work-link"
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-event="outbound_content"
                  >
                    <Text>Visit</Text> <Text>{v.title}</Text> <ArrowUpRight />
                  </a>
                )}
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
export function Insights() {
  return (
    <section className="shell block" id="insights">
      <Label>
        <Text>Content &amp; insights</Text>
      </Label>
      <h2>
        <Text>Sharing What I Learn</Text>
      </h2>
      <p className="lead">
        <Text>
          I share practical insights on performance marketing, media buying,
          marketing strategy, and business growth to help business owners and
          marketers make more informed decisions.
        </Text>
      </p>
      <div className="columns">
        {categories
          .slice(0, site.features.additionalContentCategories ? undefined : 3)
          .map((cat, i) => {
            const Icon = [Video, Play, BookOpen][i] || BookOpen;
            return (
              <div key={cat.title}>
                <Icon size={24} />
                <h3>
                  <Text>{cat.title}</Text>
                </h3>
                <p>
                  <Text>{cat.text}</Text>
                </p>
                {insights
                  .filter((item) => item.category === cat.title)
                  .map((item) => (
                    <article key={item.url}>
                      {item.thumbnail && (
                        <Image
                          src={item.thumbnail}
                          alt=""
                          width={480}
                          height={270}
                        />
                      )}
                      <a
                        className="work-link"
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-event="outbound_content"
                      >
                        <Text>{item.title}</Text>
                        <ArrowUpRight size={16} />
                      </a>
                      {item.date && (
                        <time dateTime={item.date}>{item.date}</time>
                      )}
                      {item.description && (
                        <p>
                          <Text>{item.description}</Text>
                        </p>
                      )}
                    </article>
                  ))}
              </div>
            );
          })}
      </div>
    </section>
  );
}
