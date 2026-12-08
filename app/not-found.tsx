import Link from "next/link";
import { LanguageSwitch, Text } from "@/components/Language";
import { Wordmark } from "@/components/UI";

export const metadata = { title: "Page not found | Shahid Mahmud" };
export default function NotFound() {
  return (
    <main className="shell privacy">
      <div className="privacy-bar">
        <Wordmark home="/" />
        <LanguageSwitch />
      </div>
      <p className="eyebrow">404</p>
      <h1>
        <Text>Page not found</Text>
      </h1>
      <Link className="work-link" href="/">
        <Text>Return to homepage</Text>
      </Link>
    </main>
  );
}
