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
        Skip to services
      </a>
      <Header fromServices />
      <PageMotion />
      <main id="services-top" className="service-directory">
        <div className="directory-heading">
          <div className="shell">
            <Label>Services</Label>
            <h1>
              How I Can Help
              <br />
              Your Business<span>.</span>
            </h1>
            <p>
              Choose the support that fits your business, from managing
              campaigns to working through a specific marketing challenge.
            </p>
          </div>
        </div>
        <div className="shell directory-grid block">
          {services.map((service) => (
            <article key={service.title}>
              <h2>{service.title}</h2>
              <ServiceDetails service={service} />
            </article>
          ))}
        </div>
      </main>
      <Footer fromServices />
    </>
  );
}
