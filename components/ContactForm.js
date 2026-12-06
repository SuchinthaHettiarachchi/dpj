"use client";
/* Enquiry form. States: empty, focus, field error, sending, success, failure.
   Design-state previews: ?state=error | sending | success | failure ; ?type=careers preselects the topic.
   Prototype only: nothing is sent yet; email delivery is wired up in the build phase. */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "./ui";

const types = [["investments", "Investments"], ["partnerships", "Partnerships"], ["careers", "Careers"], ["other", "Other"]];
const EMPTY = { name: "", last: "", email: "", phone: "", company: "", type: "", message: "", consent: false };
const rules = {
  "f-name": v => v.name.trim().length > 1,
  "f-last": v => v.last.trim().length > 1,
  "f-email": v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email),
  "f-phone": v => v.phone.replace(/\D/g, "").length >= 9,
  "f-type": v => !!v.type,
  "f-message": v => v.message.trim().length >= 20,
  "f-consent": v => v.consent
};

const Err = ({ children }) => <span className="field__error"><Icon name="alert" />{children}</span>;

export default function ContactForm({ state, type }) {
  const [v, setV] = useState({ ...EMPTY, type: types.some(t => t[0] === type) ? type : "" });
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState({});
  const [phase, setPhase] = useState("idle"); // idle | sending | success
  const [failed, setFailed] = useState(false);
  const form = useRef(null);

  // design-state previews
  useEffect(() => {
    if (state === "error") setErrors(Object.fromEntries(Object.keys(rules).map(id => [id, true])));
    if (state === "sending") { setV({ ...EMPTY, name: "Nimal", last: "Perera", email: "nimal@company.lk", phone: "+94 77 123 4567", type: "partnerships", message: "We'd like to discuss a partnership on an upcoming port project.", consent: true }); setPhase("sending"); }
    if (state === "success") setPhase("success");
    if (state === "failure") setFailed(true);
  }, [state]);

  const update = (k, val) => {
    const next = { ...v, [k]: val };
    setV(next);
    // re-check a field once it is showing an error, so the message clears as soon as it is fixed
    const id = "f-" + (k === "consent" ? "consent" : k);
    if (errors[id] && rules[id]) setErrors(e => ({ ...e, [id]: !rules[id](next) }));
  };

  const submit = e => {
    e.preventDefault();
    setFailed(false);
    const errs = Object.fromEntries(Object.entries(rules).map(([id, ok]) => [id, !ok(v)]));
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) {
      setShake(Object.fromEntries(Object.entries(errs).filter(([, bad]) => bad).map(([id]) => [id, Date.now()])));
      requestAnimationFrame(() => form.current?.querySelector(".is-error input, .is-error textarea")?.focus());
      return;
    }
    setPhase("sending");
    setTimeout(() => setPhase("success"), 1400);
  };

  const cls = id => `field${errors[id] ? " is-error" : ""}${shake[id] ? " shake" : ""}`;
  const sending = phase === "sending";

  if (phase === "success") {
    const t = types.find(x => x[0] === (v.type || "investments"));
    return (
      <div className="contact2__form">
        <div className="form-success" aria-live="polite">
          <div className="form-success__ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg></div>
          <h3>Thank you, we&apos;ve received your enquiry</h3>
          <p style={{ margin: "12px auto 0", color: "var(--color-text-muted)" }}>Your {t[1].toLowerCase()} enquiry has been sent to the right team. We&apos;ve also emailed you a confirmation. Expect a reply within two working days.</p>
          <p style={{ margin: "12px auto 0" }}><small><span className="todo">Prototype preview</span> Enquiries aren&apos;t sent anywhere yet. Email delivery gets connected in the build phase.</small></p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
            <Link className="btn btn--dark" href="/">Back to home</Link>
            <button className="btn btn--outline" onClick={() => { setV(EMPTY); setErrors({}); setPhase("idle"); }}>Send another enquiry</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="contact2__form">
      <form ref={form} noValidate onSubmit={submit}>
        <div className="alert alert--error" hidden={!failed} style={{ marginBottom: 24 }}><Icon name="alert" /><div><strong>Your message couldn&apos;t be sent</strong><p>Please check your connection and try again, or email us at info@dpjgroup.lk.</p></div></div>
        <div className="form-grid">
          <div className={cls("f-name")} id="f-name"><label htmlFor="name">First name *</label><input className="input" id="name" name="name" autoComplete="given-name" placeholder="First name" required disabled={sending} value={v.name} onChange={e => update("name", e.target.value)} /><Err>Please enter your first name</Err></div>
          <div className={cls("f-last")} id="f-last"><label htmlFor="last">Last name *</label><input className="input" id="last" name="last" autoComplete="family-name" placeholder="Last name" required disabled={sending} value={v.last} onChange={e => update("last", e.target.value)} /><Err>Please enter your last name</Err></div>
          <div className={`${cls("f-email")} full`} id="f-email"><label htmlFor="email">Work email *</label><input className="input" id="email" type="email" name="email" autoComplete="email" placeholder="you@company.com" required disabled={sending} value={v.email} onChange={e => update("email", e.target.value)} /><Err>Enter a valid email address, like name@company.com</Err></div>
          <div className={`${cls("f-phone")} full`} id="f-phone"><label htmlFor="phone">Phone number *</label>
            <div className="phone"><select className="phone__cc" aria-label="Country code" disabled={sending}><option>LK +94</option><option>AU +61</option><option>UK +44</option><option>US +1</option><option>AE +971</option><option>IN +91</option></select><input className="input" id="phone" type="tel" name="phone" autoComplete="tel-national" placeholder="7X XXX XXXX" required disabled={sending} value={v.phone} onChange={e => update("phone", e.target.value)} /></div>
            <Err>Enter a phone number we can reach you on</Err></div>
          <div className="field full" id="f-company"><label htmlFor="company">Company <span style={{ color: "var(--grey-600)", fontWeight: 400 }}>(optional)</span></label><input className="input" id="company" name="company" autoComplete="organization" placeholder="Company name" disabled={sending} value={v.company} onChange={e => update("company", e.target.value)} /></div>
          <fieldset className={`${cls("f-type")} full`} style={{ border: 0, padding: 0, margin: 0 }} id="f-type">
            <legend className="label" style={{ marginBottom: 12 }}>What is your enquiry about? *</legend>
            <div className="seg seg--checks">
              {types.map(([val, l]) => <label key={val}><input type="radio" name="type" value={val} checked={v.type === val} disabled={sending} onChange={() => update("type", val)} /><span>{l}</span></label>)}
            </div>
            <Err>Choose what your enquiry is about</Err>
          </fieldset>
          <div className={`${cls("f-message")} full`} id="f-message"><label htmlFor="message">Message *</label><textarea className="textarea" id="message" name="message" placeholder="Tell us a little about your enquiry" required disabled={sending} value={v.message} onChange={e => update("message", e.target.value)} /><span className="field__hint">Minimum 20 characters</span><Err>Please write at least 20 characters</Err></div>
          <div className={`${cls("f-consent")} full`} id="f-consent"><label className="check"><input type="checkbox" id="consent" required disabled={sending} checked={v.consent} onChange={e => update("consent", e.target.checked)} /><span>I agree to DPJ Group storing my details to respond to this enquiry, as described in the <Link href="/privacy-policy">Privacy Policy</Link>. *</span></label><Err>Please accept the Privacy Policy to continue</Err></div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="visually-hidden" aria-hidden="true" />{/* honeypot */}
          <div className="full">
            <button className={`btn btn--lg btn--block${sending ? " is-loading" : ""}`} type="submit"><span className="lbl">{sending ? "Sending…" : "Send enquiry"}</span><span className="spinner"></span>{sending ? null : <Icon name="arrow" className="arr" />}</button>
            <small className="contact2__safe"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" /></svg>Protected by CAPTCHA</small>
          </div>
        </div>
      </form>
    </div>
  );
}
