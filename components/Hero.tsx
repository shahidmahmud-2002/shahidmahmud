import { ArrowDownRight } from "lucide-react";
import { site } from "@/config/site";
import { Label, Meeting, Portrait, Socials } from "./UI";
export function Hero() {
  return (
    <section className="shell hero" id="home">
      <div className="hero-copy">
        <Label>HELLO, I&apos;M</Label>
        <h1>
          Shahid
          <br />
          Mahmud<span>.</span>
        </h1>
        <p className="designation">{site.role}</p>
        <div className="intro">
          {site.hero.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="actions">
          <Meeting />
          <a href="#work" className="work-link">
            Explore My Work <ArrowDownRight size={16} />
          </a>
        </div>
        <Socials />
      </div>
      <Portrait />
    </section>
  );
}
