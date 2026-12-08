import { LanguageSwitch, Text } from "@/components/Language";
import { Wordmark } from "@/components/UI";
import { site } from "@/config/site";
import bn from "@/data/bn.json";
import { backendUrl } from "@/config/inquiries";
export const metadata = {
  title: "Inquiry inbox | Shahid Mahmud",
  robots: { index: false, follow: false },
};
export default function Admin() {
  const query =
    "to:" +
    site.email +
    ' {subject:"Business inquiry" subject:"' +
    bn["Business inquiry"] +
    '"}';
  const mailbox =
    "https://mail.google.com/mail/?authuser=" +
    encodeURIComponent(site.email) +
    "#search/" +
    encodeURIComponent(query);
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
        <>
          <p>
            <Text>
              Inquiries currently arrive by email. Sign in to the owner’s Gmail
              account to see messages sent from the form.
            </Text>
          </p>
          <a className="btn" href={mailbox} rel="noreferrer">
            <Text>View inquiries in Gmail</Text>
          </a>
        </>
      )}
    </main>
  );
}
