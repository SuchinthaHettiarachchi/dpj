/* Subsidiary page template (FRD: Subsidiary Pages – rough plan until DPJ fills the form)
   Exactly two CTAs per page:
   Leadership -> board-of-directors.html#<slug>-leadership
   Projects   -> projects.html?category=<slug>                                         */
(function () {
  const D = DPJ, { icon, ph } = UI;
  const s = D.subsidiaries.find(x => x.slug === document.body.dataset.sub);
  document.title = `${s.name} | DPJ Group of Companies`;
  const projects = D.projects.filter(p => p.sub === s.slug);
  const others = D.subsidiaries.filter(x => x !== s);
  document.getElementById("main").innerHTML = `
<!-- HERO -->
<section class="sub-hero on-dark">
  <div class="sub-hero__copy">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon("chevR")}<span>Subsidiaries</span>${icon("chevR")}<span aria-current="page">${s.short}</span></nav>
    <div class="sub-hero__icon">${icon(s.icon)}</div>
    <p class="eyebrow">A DPJ Group company</p>
    <h1>${s.name}</h1>
    <p class="lead">${s.tagline}</p>
    <div class="sub-hero__ctas">
      <a class="btn btn--lg" href="projects.html?category=${s.slug}">View ${s.short.toLowerCase()} projects ${icon("arrow")}</a>
      <a class="btn btn--outline btn--lg" href="board-of-directors.html#${s.slug}-leadership">Meet the leadership</a>
    </div>
  </div>
  <div class="sub-hero__media">${ph(s.short + " · hero photo", s.tone)}</div>
</section>

<!-- INTRODUCTION -->
<section class="section">
  <div class="container split">
    <div>
      <p class="eyebrow" data-reveal>Who we are</p>
      <h2 data-reveal style="--i:1">${s.line}</h2>
    </div>
    <div>
      <p class="lead" data-reveal>${s.name} is the ${s.short.toLowerCase()} arm of DPJ Group. It runs its own equipment and employs its own engineers and crews. <span class="todo">to confirm</span></p>
      <p data-reveal style="--i:1">On larger jobs it works with the other DPJ companies, so foundations, steel, haulage and the building itself can sit under one contract.</p>
    </div>
  </div>
</section>

<!-- KEY FIGURES -->
<section class="section section--dark on-dark section--tight">
  <div class="container grid grid-4">
    ${s.figures.map(([n, suf, l], i) => `<div class="stat-block" data-reveal style="--i:${i}"><div class="stat"><span data-count="${n}">0</span><span class="plus">${suf}</span></div><p>${l}</p></div>`).join("")}
  </div>
</section>

<!-- SERVICES -->
<section class="section section--subtle">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow" data-reveal>Services & capabilities</p><h2 data-reveal style="--i:1">What ${s.name} does</h2></div></div>
    <div class="services">${s.services.map(([ic, t, d], i) => `<div class="service" data-reveal style="--i:${i % 3}"><div class="cap__ico">${icon(ic)}</div><h5>${t}</h5><p>${d}</p></div>`).join("")}</div>
  </div>
</section>

<!-- SELECTED PROJECTS (CMS) -->
<section class="section">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow" data-reveal>Selected projects</p><h2 data-reveal style="--i:1">Recent ${s.short.toLowerCase()} work</h2></div>
      <a class="btn btn--dark" href="projects.html?category=${s.slug}">All ${s.short.toLowerCase()} projects ${icon("arrow")}</a></div>
    <div class="pgrid">${projects.map(UI.projectCard).join("")}</div>
  </div>
</section>

<!-- THE TWO CTAs -->
<section class="section" style="padding-top:0">
  <div class="container cta-duo">
    <a class="cta-card cta-card--dark" href="board-of-directors.html#${s.slug}-leadership" data-reveal>
      <span class="eyebrow" style="color:var(--yellow-300)">Leadership</span>
      <h3>Meet the people leading ${s.name}</h3>
      <p>See the directors and managers behind our ${s.short.toLowerCase()} work.</p>
      <span class="btn">View leadership ${icon("arrow")}</span>
    </a>
    <a class="cta-card cta-card--yellow" href="projects.html?category=${s.slug}" data-reveal style="--i:1">
      <span class="eyebrow" style="color:var(--ink-900)">Projects</span>
      <h3>Explore ${s.short.toLowerCase()} projects</h3>
      <p>Browse completed and ongoing work, filtered to ${s.short}.</p>
      <span class="btn btn--dark">View projects ${icon("arrow")}</span>
    </a>
  </div>
</section>

<!-- OTHER COMPANIES -->
<section class="section section--subtle">
  <div class="container">
    <div class="section-head"><div><p class="eyebrow">The group</p><h2>Our other companies</h2></div></div>
    <div class="grid grid-3">${others.map((o, i) => `<a class="scard" href="${o.slug}.html" data-reveal style="min-height:300px;--i:${i}">${ph(o.short, o.tone)}<span class="scard__icon">${icon(o.icon)}</span><div class="scard__body"><h3>${o.short}</h3><span class="link-arrow"><span>Explore</span>${icon("arrow")}</span></div></a>`).join("")}</div>
  </div>
</section>`;
  UI.observe(); UI.counters();
})();
