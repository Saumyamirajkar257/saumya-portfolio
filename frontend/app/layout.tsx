import "@fontsource/anton/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import "./content.css";
import "./exhibition.css";
import { site } from "@/lib/site";
import Navigation from "@/components/Navigation";
import { ArrowUp } from "lucide-react";

export const metadata = {
  metadataBase: new URL(site),
  title: "Saumya Mirajkar",
  icons: { icon: "/favicon.svg" },
};
export const viewport = { themeColor: "#0b0b0b", colorScheme: "dark" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="wrap">
          <span>© 2026 Saumya Mirajkar</span>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="#main">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
      </body>
    </html>
  );
}
