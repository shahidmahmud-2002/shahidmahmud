import { Text } from "@/components/Language";
import { PageMotion } from "@/components/PageMotion";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About, Expertise, Services, Work } from "@/components/Profile";
import { Cases, Insights, Ventures } from "@/components/Publishing";
import { Contact, Newsletter, Footer } from "@/components/Contact";
import { caseStudies } from "@/data/publishing";
import { site } from "@/config/site";
export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": site.domain + "/#person",
        name: site.name,
        url: site.domain,
        jobTitle: "Performance Marketer",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
      },
      {
        "@type": "WebSite",
        name: site.name,
        url: site.domain,
        publisher: { "@id": site.domain + "/#person" },
      },
    ],
  };
  return (
    <>
      <a className="skip" href="#main">
        <Text>Skip to content</Text>
      </a>
      <Header />
      <PageMotion />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Expertise />
        <Services />
        <Cases />
        <Work hasCases={site.features.caseStudies && caseStudies.length > 0} />
        <Ventures />
        <Insights />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
