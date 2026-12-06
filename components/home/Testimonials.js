"use client";
import { useState } from "react";
import { Icon, Ph, Todo } from "../ui";

const tq = [
  ["DPJ delivered the interchange two weeks ahead of schedule without a single safety incident. The traffic diversions worked from day one.", "Project Director", "Road Development Authority"],
  ["The ground was soft clay to 30 m. DPJ's piling crew changed the method in the first week and still finished on programme.", "Chief Engineer", "Private developer"],
  ["DPJ Steel fabricated the frame while the slab was being poured, so erection started the day the site was ready.", "Operations Head", "Logistics operator"]
];

export default function Testimonials() {
  const [ti, setTi] = useState(0);
  const show = n => setTi((n + tq.length) % tq.length);
  return (
    <section className="section section--dark on-dark" id="testimonials">
      <div className="container testi">
        <div>
          <div className="testi__mark"><Icon name="quote" /></div>
          <p className="eyebrow">Testimonials</p>
          <h2>What our clients say</h2>
          <div className="testi__nav">
            <button className="icon-btn" aria-label="Previous testimonial" onClick={() => show(ti - 1)}><Icon name="arrowLeft" /></button>
            <button className="icon-btn" aria-label="Next testimonial" onClick={() => show(ti + 1)}><Icon name="arrow" /></button>
          </div>
        </div>
        <div className="testi__slides" aria-live="polite">
          {tq.map(([q, r, c], i) => (
            <figure key={i} className={`testi__slide${i === ti ? " is-active" : ""}`}>
              <blockquote>“{q}”</blockquote>
              <figcaption className="testi__who"><Ph label="" tone={["ink", "steel", "sand"][i]} seed={i} /><div><b>Full name <Todo /></b><span>{r}, {c}</span></div></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
