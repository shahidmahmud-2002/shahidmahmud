import localFont from "next/font/local";
import { ArrowDownRight } from "lucide-react";
import { site } from "@/config/site";
import { Label, Meeting, Portrait, Socials } from "./UI";
const nameFont = localFont({
  src: "../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2",
  variable: "--font-name",
  weight: "700",
  display: "swap",
});

export function Hero() {
  return (
    <section className="cover" id="home">
      <div className="shell hero">
        <div className="hero-copy">
          <Label>HELLO, I&apos;M</Label>
          <h1 className={nameFont.variable}>
            Shahid
            <br />
            <span className="surname">Mahmud</span>
            <span>.</span>
          </h1>
          <p className="designation">{site.role}</p>
          <div className="intro">
            <p>{site.hero[0]}</p>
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
      </div>
    </section>
  );
}
