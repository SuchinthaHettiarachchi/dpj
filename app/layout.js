import { Montserrat } from "next/font/google";
import Nav from "@/components/Nav";
import { Effects, WhatsApp, PalettePicker } from "@/components/SiteEffects";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/layout.css";
import "@/styles/pages.css";
import "@/styles/theme.css";
import "@/styles/next.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

const description = "DPJ Group of Companies is a family-run Sri Lankan group made up of DPJ Construction, DPJ Piling, DPJ Transport and DPJ Steel.";
export const metadata = {
  title: { default: "DPJ Group of Companies | Construction, Piling, Transport & Steel", template: "%s | DPJ Group of Companies" },
  description,
  robots: { index: false, follow: false }, // prototype: keep search engines out until launch
  icons: { icon: { url: "/assets/img/favicon.svg", type: "image/svg+xml" } },
  openGraph: { type: "website", siteName: "DPJ Group of Companies", title: "DPJ Group of Companies | Construction, Piling, Transport & Steel", description }
};
export const viewport = { themeColor: "#141414" };

/* Applies the saved (or ?palette=) colour palette before first paint, so there is no flash */
const paletteScript = `try{document.documentElement.dataset.palette=new URLSearchParams(location.search).get("palette")||localStorage.getItem("dpj-palette")||"navy"}catch(e){document.documentElement.dataset.palette="navy"}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable} data-palette="navy" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
      </head>
      <body>
        <Nav />
        {children}
        <WhatsApp />
        <PalettePicker />
        <Effects />
      </body>
    </html>
  );
}
