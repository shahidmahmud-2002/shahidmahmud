import { Text } from "@/components/Language";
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
          <Label>
            <Text>HELLO, I&apos;M</Text>
          </Label>
          <h1 className={nameFont.variable}>
            <Text>Shahid</Text>
            <br />
            <span className="surname">
              <Text>Mahmud</Text>
            </span>
            <span>.</span>
          </h1>
          <p className="designation">
            <Text>{site.role}</Text>
          </p>
          <div className="intro">
            <p>
              <Text>{site.hero[0]}</Text>
            </p>
          </div>
          <div className="actions">
            <Meeting />
            <a href="#work" className="work-link">
              <Text>Explore My Work</Text> <ArrowDownRight size={16} />
            </a>
          </div>
          <Socials />
        </div>
        <Portrait />
      </div>
    </section>
  );
}
