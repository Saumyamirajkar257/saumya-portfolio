import { email } from "@/lib/profile";
import { meta } from "@/lib/site";
export const metadata = meta(
  "/terms",
  "Terms",
  "Portfolio materials, demonstrations and contact terms.",
);
export default function Terms() {
  return (
    <article className="wrap prose section">
      <h1>Terms of use</h1>
      <h2>Work and attribution</h2>
      <p>
        Saumya Mirajkar shares these case studies for professional review and learning. Please ask
        before reusing text, photos or designs. Linked repositories have their own license terms. Issuer
        names and project assets belong to their respective owners.
      </p>
      <h2>Demonstrations</h2>
      <p>
        Simulations illustrate engineering decisions with sample inputs. They do not control equipment,
        process real payments or provide professional advice. Check the linked project notes for the
        scope of each result.
      </p>
      <h2>Using the site</h2>
      <p>
        Use the inquiry form for professional messages. Don’t submit private records, spam the service
        or attempt to access private workspaces.
      </p>
      <p>
        For permissions or corrections, email <a href={"mailto:" + email}>{email}</a>.
      </p>
    </article>
  );
}
