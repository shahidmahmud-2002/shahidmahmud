import { Text } from "@/components/Language";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Contact";
import { Label } from "@/components/UI";
import { ServiceDetails } from "@/components/ServiceDetails";
import { PageMotion } from "@/components/PageMotion";
import { services } from "@/data/profile";

const title = "Marketing Services | Shahid Mahmud";
const description =
  "Explore performance marketing, consultancy, marketing audits and paid one-to-one consultations with Shahid Mahmud.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <a className="skip" href="#services-top">
        <Text>Skip to services</Text>
      </a>
      <Header fromServices />
      <PageMotion />
      <main id="services-top" className="service-directory">
        <div className="directory-heading">
          <div className="shell">
            <Label>
              <Text>Services</Text>
            </Label>
            <h1>
              <Text>How I Can Help</Text>
              <br />
              <Text>Your Business</Text>
              <span>.</span>
            </h1>
            <p>
              <Text>
                Choose the support that fits your business, from managing
                campaigns to working through a specific marketing challenge.
              </Text>
            </p>
          </div>
        </div>
        <div className="shell directory-grid block">
          {services.map((service) => (
            <article key={service.title}>
              <h2>
                <Text>{service.title}</Text>
              </h2>
              <ServiceDetails service={service} />
            </article>
          ))}
        </div>
      </main>
      <Footer fromServices />
    </>
  );
}
