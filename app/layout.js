import { Montserrat } from "next/font/google";
import Nav from "@/components/Nav";
import { Effects, WhatsApp } from "@/components/SiteEffects";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/layout.css";
import "@/styles/pages.css";
import "@/styles/theme.css";
import "@/styles/next.css";
import "@/styles/motion.css";

// italic is loaded too, so the signature and <em> render true italics
const montserrat = Montserrat({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-montserrat", display: "swap" });

const description = "Sri Lankan engineering group since 1960: piling, building construction, crane hire and pre-engineered steel buildings for local and international clients.";
export const metadata = {
  title: { default: "DPJ Group Sri Lanka | Piling, Construction, Cranes & Steel", template: "%s | DPJ Group" },
  description,
  robots: { index: false, follow: false }, // prototype: keep search engines out until launch
  icons: { icon: { url: "/assets/img/favicon.svg", type: "image/svg+xml" } },
  openGraph: { type: "website", siteName: "DPJ Group of Companies", title: "DPJ Group of Companies | Construction, Piling, Transport & Steel", description }
};
export const viewport = { themeColor: "#141414" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable} data-scroll-behavior="smooth">
      <body>
        <Nav />
        {children}
        <WhatsApp />
        <Effects />
      </body>
    </html>
  );
}
