import { email } from "@/lib/profile";
import { meta } from "@/lib/site";
export const metadata = meta(
  "/privacy",
  "Privacy",
  "How browsing, portfolio search and inquiries work.",
);
export default function Privacy() {
  return (
    <article className="wrap prose section">
      <h1>Privacy</h1>
      <h2>Browsing</h2>
      <p>
        Cloudflare Pages serves this site. Requests include network details such as your IP address
        and browser information. Cloudflare may process them for delivery, security and service
        logs. The public site sets no analytics cookies and loads no advertising or analytics
        scripts.
      </p>
      <h2>Search and Ask Saumya</h2>
      <p>
        Your questions are matched to public portfolio text in your browser. No chat is saved or
        sent to a model. Closing the dialog clears your question. The sample invoice, wallet and
        sensor controls use temporary page state. External links open sites with their own privacy
        policies.
      </p>
      <h2>Inquiries</h2>
      <p>
        When you submit the form, a Cloudflare Pages Function checks the fields and uses your IP
        address to limit spam. If accepted, your name, email, message, time and handling status are
        stored in a private Cloudflare KV inbox for 30 days. Short-lived hashes of network and
        request data help prevent repeat submissions. Please leave out sensitive details.
      </p>
      <p>
        Saumya uses these details to respond. An email you send directly or a reply may remain in
        the email account until the conversation is resolved and reviewed for deletion. Earlier
        submissions in Firebase are reviewed separately for manual deletion. For access or deletion
        requests, write to <a href={"mailto:" + email}>{email}</a>.
      </p>
      <h2>Owner tools</h2>
      <p>
        Google Firebase handles owner authentication, private drafts, audit events and legacy
        inquiries. Owner sign-in uses browser session storage. The owner’s study log and preferences
        stay in local storage on that device until cleared.
      </p>
    </article>
  );
}
