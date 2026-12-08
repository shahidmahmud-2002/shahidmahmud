import { LanguageSwitch, Text } from "@/components/Language";
import { Wordmark } from "@/components/UI";
import { backendUrl } from "@/config/inquiries";
export const metadata = {
  title: "Inquiry inbox | Shahid Mahmud",
  robots: { index: false, follow: false },
};
export default function Admin() {
  return (
    <main className="shell privacy">
      <div className="privacy-bar">
        <Wordmark home="/" />
        <LanguageSwitch />
      </div>
      <h1>
        <Text>Inquiry inbox</Text>
      </h1>
      {backendUrl ? (
        <a className="btn" href={backendUrl + "/admin"}>
          <Text>Sign in with Cloudflare Access</Text>
        </a>
      ) : (
        <p>
          <Text>
            Owner sign-in will be available once the inbox is connected.
          </Text>
        </p>
      )}
    </main>
  );
}
