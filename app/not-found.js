import Link from "next/link";
import { Icon } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="nf" style={{ isolation: "isolate" }}>
      <div className="tape" aria-hidden="true"></div><div className="tape tape--2" aria-hidden="true"></div>
      <div>
        {/* Illustration: 4 – traffic cone – 4 */}
        <div className="nf__num" aria-hidden="true"><i>4</i>
          <svg className="cone" viewBox="0 0 100 126"><path d="M38 8h24l26 100H12z" fill="#F5B800" /><path d="M33 30h34l5 18H28zM26 62h48l5 20H21z" fill="#FFFFFF" /><rect x="2" y="106" width="96" height="16" rx="4" fill="#141414" /></svg>
          <i>4</i></div>
        <p className="eyebrow" style={{ justifyContent: "center", display: "flex", marginTop: 24 }}>Error 404</p>
        <h1 style={{ fontSize: "var(--fs-h2)" }}>Page not found</h1>
        <p className="lead" style={{ margin: "16px auto 0" }}>The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <div className="nf__links">
          <Link className="btn btn--lg btn--dark" href="/"><Icon name="arrowLeft" /> Back to home</Link>
          <Link className="btn btn--lg btn--outline" href="/projects">View projects</Link>
          <Link className="btn btn--lg btn--outline" href="/contact">Contact us</Link>
        </div>
      </div>
    </main>
  );
}
