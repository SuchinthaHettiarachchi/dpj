/* =========================================================
   DPJ Group – shared UI: icons, navbar, drawer, footer,
   WhatsApp, reveals, counters, filters, lightbox, forms
   ========================================================= */
(function () {
  const D = window.DPJ;
  const Q = new URLSearchParams(location.search);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* ?capture → everything visible, no motion (for Figma import / screenshots) */
  if (Q.has("capture")) document.documentElement.classList.add("capture");

  /* ---------- Icons (one set, 2px stroke, 24 grid) ---------- */
  const P = {
    arrow: "M5 12h14M13 6l6 6-6 6", arrowLeft: "M19 12H5M11 6l-6 6 6 6", chev: "m6 9 6 6 6-6", chevR: "m9 6 6 6-6 6", plus: "M12 5v14M5 12h14", x: "M18 6 6 18M6 6l12 12",
    building: "M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17M15 9h4a1 1 0 0 1 1 1v11M2 21h20M8 7h3M8 11h3M8 15h3",
    piling: "M4 21h16M8 3v18M16 3v18M8 7h8M8 12h8M8 17h8", truck: "M3 17V6a1 1 0 0 1 1-1h10v12M14 9h4l3 4v4h-2M3 17h2M9 17h6M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    beam: "M4 5h16M4 19h16M12 5v14M8 5v2M16 5v2M8 17v2M16 17v2", road: "M5 21 9 3M19 21 15 3M12 6v2M12 11v2M12 16v2", home: "M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6",
    factory: "M3 21V10l6 4V10l6 4V6l6 3v12zM3 21h18", hardhat: "M3 18h18M5 18v-3a7 7 0 0 1 14 0v3M10 8V5h4v3", ruler: "M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2",
    layers: "m12 3 9 5-9 5-9-5zM3 13l9 5 9-5", shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z", gauge: "M12 14l4-5M4 18a9 9 0 1 1 16 0", drill: "M12 3v4M8 7h8l-1 5H9zM12 12v9M10 16l4 2",
    anchor: "M12 7v14M5 13a7 7 0 0 0 14 0M8 11h8M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4", package: "m12 3 8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12 4 7.5",
    crane: "M6 21V4h2v17M4 21h8M8 4h13M8 8l6-4M17 4v6M15 10h4v3h-4z", route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2", spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2", mail: "M3 6h18v12H3zM3 7l9 6 9-6",
    pin: "M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4", calendar: "M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M18 14a6 6 0 0 1 4 7", target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6", heart: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",
    leaf: "M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l8-8", award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14 7 21l5-3 5 3-1.5-7", handshake: "M3 11l4-4 5 2 5-2 4 4-7 7a2 2 0 0 1-3 0zM12 9l-3 3a1.5 1.5 0 0 0 2 2l2-2",
    trend: "M3 17 9 11l4 4 8-8M15 7h6v6", briefcase: "M3 8h18v12H3zM8 8V5h8v3M3 13h18", check: "M5 12l5 5 9-10", alert: "M12 8v5M12 16h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4", quote: "M7 11H4V7h4v4l-2 6M17 11h-3V7h4v4l-2 6", history: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l4 2",
    sitemap: "M10 3h4v4h-4zM3 17h4v4H3zM10 17h4v4h-4zM17 17h4v4h-4zM12 7v5M5 17v-3h14v3", book: "M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 19V5", compass: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9l-2 5-5 2 2-5z",
    news: "M4 5h13v14H5a1 1 0 0 1-1-1zM17 9h3v9a1 1 0 0 1-2 0M7 9h6M7 13h6M7 16h4", grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
    facebook: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z", linkedin: "M4 9h4v12H4zM6 6.5V6.4M10 9h4v2a4 4 0 0 1 7 2v8h-4v-7a2 2 0 0 0-4 0v7h-3z",
    instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01", youtube: "M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z",
    whatsapp: "M4 20l1.3-4A8 8 0 1 1 8 18.7zM9.2 8.5c-.4 2.6 3.5 6.6 6.3 6.3l.6-1.6-2-1-1 1c-1.2-.5-2.3-1.6-2.8-2.8l1-1-1-2z"
  };
  /* Concept icons come from Icons8 "Simple Small" (free PNG, credit link in the footer). They are drawn
     as a mask so they take the current text colour and follow the palette. UI glyphs stay as SVG. */
  const I8 = { building: "building", piling: "oil-rig", truck: "truck", beam: "metal", road: "road", home: "home", factory: "factory",
    hardhat: "helmet", ruler: "ruler", layers: "layers", shield: "shield", gauge: "speedometer", drill: "drill", anchor: "anchor",
    package: "package", crane: "crane", route: "route", clock: "clock", spark: "sparkling", phone: "phone", mail: "new-post",
    pin: "marker", calendar: "calendar", users: "conference-call", target: "goal", eye: "visible", heart: "like", leaf: "leaf",
    award: "trophy", handshake: "handshake", trend: "line-chart", briefcase: "briefcase", history: "time-machine",
    sitemap: "tree-structure", book: "book", compass: "compass", news: "news", grid: "grid", lock: "lock", whatsapp: "whatsapp" };
  const icon = (n, cls = "") => I8[n] ? `<svg class="i8 ${cls}" viewBox="0 0 24 24" aria-hidden="true" style="--i8:url(https://img.icons8.com/p1em/64/${I8[n]}.png)"></svg>` : `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.spark}"/></svg>`;
  /* ---------- Stock photo library (Unsplash, free licence) – placeholders until DPJ supplies real photos ---------- */
  const POOLS = {
    construction: ["1541888946425-d81bb19240f5", "1504307651254-35680f356dfd", "1508450859948-4e04fabaa4ea", "1589939705384-5185137a7f0f", "1587582423116-ec07293f0395", "1531834685032-c34bf0d84c77", "1429497419816-9ca5cfb4571a", "1607027919479-e12efc3525b5", "1539788442914-af8df1f9f80d", "1563166423-482a8c14b2d6", "1503708928676-1cb796a0891e", "1529926691761-20fb82067c71"],
    hero: ["1541888946425-d81bb19240f5", "1569169513673-2cecbfc943a9", "1628645419184-26a1f2757340", "1618582948377-cd7eb0e8cb14"],
    piling: ["1628645419184-26a1f2757340", "1630288214173-a119cf823388", "1582540730843-f4418d96ccbe", "1569925457326-59b1c3611227", "1649807533255-bbc9c9fb7d77", "1575281923032-f40d94ef6160", "1610477865545-37711c53144d"],
    transport: ["1618582948377-cd7eb0e8cb14", "1622645636770-11fbf0611463", "1629807472592-2649bfa09f9c", "1671022412547-75c4cb01f47e", "1618906460527-05607b30f84b", "1624084340915-8ef036692deb", "1611746351408-c0a1346be8e8", "1686945127938-0296f10937ed"],
    steel: ["1504328345606-18bbc8c9d7d1", "1609627016501-b862497c7294", "1622109912940-2bddde35274d", "1493476523860-a6de6ce1b0c3", "1609348632802-b952f368fc3a", "1509024368907-57294758cfc5", "1668140736531-d23950307b3c", "1724814884431-5f931c9620ae"],
    portrait: ["1560250097-0b93528c311a", "1585240975858-7264fd020798", "1648474484044-bb82df2f5a1f", "1640531005390-38bd92755d6a", "1637589267610-6c66fc2a086b", "1758518727984-17b37f2f0562", "1718209881007-c0ecdfc00f9d", "1617244147299-5ef406921c35"],
    community: ["1652971876875-05db98fab376", "1628717341663-0007b0ee2597", "1593113598332-cd288d649433", "1559027615-cd4628902d4a"],
    office: ["1598368195835-91e67f80c9d7", "1649688066830-a0cf04d1bc41", "1598367815092-a2c0cbc1ea3d", "1748050868733-f5db24b7e154"]
  };
  const used = {};
  const kindOf = l => {
    l = (l || "").toLowerCase();
    if (/portrait|chairman|director|founder|leader|person|^$/.test(l)) return "portrait";
    if (/hero video|hero photo · slide/.test(l)) return "hero";
    if (/piling|pile|foundation/.test(l)) return "piling";
    if (/transport|fleet|truck|haul|dispatch|logistic/.test(l)) return "transport";
    if (/steel|fabricat|weld|beam/.test(l)) return "steel";
    if (/csr|community|school|volunteer|news/.test(l)) return "community";
    if (/office|company|team|career|meeting/.test(l)) return "office";
    return "construction";
  };
  const photoUrl = (label, w) => {
    const k = kindOf(label), pool = POOLS[k], slide = /slide (\d)/.exec(label || "");
    let i;
    if (slide) i = (+slide[1] - 1) % pool.length;
    else { used[k] = (used[k] ?? ((document.body.dataset.page || "").length * 7) % pool.length) + 1; i = used[k] % pool.length; }
    return { k, src: `https://images.unsplash.com/photo-${pool[i]}?auto=format&fit=crop&w=${w}&q=70` };
  };
  const big = l => /hero|21:9|featured|cover|banner/i.test(l || "");
  const photo = (label, eager) => {
    const isBig = big(label), { k, src } = photoUrl(label, isBig ? 1600 : 900);
    const base = src.replace(/&w=\d+/, "");
    const set = (isBig ? [800, 1200, 1600, 2200] : [500, 900, 1300]).map(w => `${base}&w=${w} ${w}w`).join(", ");
    const first = eager && !/slide [2-9]/.test(label || "");
    return { k, html: `<img src="${src}" srcset="${set}" sizes="${isBig ? "100vw" : "(max-width: 640px) 100vw, 50vw"}" alt="" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">` };
  };
  const ph = (label, tone = "ink", ratio) => { const p = photo(label, big(label)); return `<div class="ph" data-kind="${p.k}" data-tone="${tone}"${ratio ? ` style="--ratio:${ratio}"` : ""}>${p.html}<span class="ph-label">${label}</span></div>`; };
  const fillPhotos = (root = document) => root.querySelectorAll(".ph:not([data-kind])").forEach(el => {
    const label = el.querySelector(".ph-label")?.textContent || ""; const p = photo(label, big(label));
    el.dataset.kind = /archive|early/i.test(label) ? "archive" : p.k; el.insertAdjacentHTML("afterbegin", p.html);
  });
  const fmtDate = s => new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const words = (t, n = 20) => t.split(/\s+/).slice(0, n).join(" ") + "…";
  const subOf = slug => D.subsidiaries.find(s => s.slug === slug);
  window.UI = { icon, ph, fmtDate, words, subOf, fillPhotos };

  /* ---------- Navigation model (FRD §2 – Navbar Tabs) ---------- */
  const NAV = [
    { key: "subsidiaries", label: "Subsidiaries", wide: true, items: D.subsidiaries.map(s => [s.slug + ".html", s.short, s.line, s.icon]) },
    { key: "projects", label: "Projects", items: [["projects.html", "All projects", "Every company", "grid"], ...D.subsidiaries.map(s => [`projects.html?category=${s.slug}`, s.short, `${s.short} projects`, s.icon])] },
    { key: "insights", label: "Insights", items: [["blog.html", "Blog", "Articles from our teams", "book"], ["news.html", "News & CSR", "Company news and community work", "news"]] },
    { key: "careers", label: "Careers", href: "careers.html" },
    { key: "about", label: "About Us", items: [
      ["our-story.html", "Our Story & Legacy", "How the group began", "history"],
      ["chairmans-message.html", "Chairman's Message", "A word from our chairman", "quote"],
      ["board-of-directors.html", "Board of Directors", "Group and subsidiary leadership", "users"],
      ["vision-mission-values.html", "Vision & Mission, Values", "Our aims and values", "compass"],
      ["group-overview.html", "Group Overview", "Our companies and structure", "sitemap"]] }
  ];
  const page = document.body.dataset.page || "";
  const section = page.split("/")[0];
  const file = page.split("/")[1] || "";
  const cur = href => (href.split("?")[0] === file + ".html" && !href.includes("?")) ? ' aria-current="page"' : "";
  const logo = `<a class="logo" href="index.html" aria-label="DPJ Group home"><img class="logo__mark" src="assets/img/dpj-logo.svg?v=5" alt="" width="70" height="42"><span class="logo__text"><b>DPJ Group</b><small>of Companies</small></span></a>`;
  const socials = (cls = "") => `<div class="socials ${cls}">${["facebook", "linkedin", "instagram", "youtube"].map(s => `<a href="#" aria-label="DPJ Group on ${s[0].toUpperCase() + s.slice(1)}">${icon(s)}</a>`).join("")}</div>`;

  const navEl = document.getElementById("site-nav");
  if (navEl) {
    navEl.className = "nav" + (document.body.dataset.nav === "over" ? " nav--over" : "");
    navEl.innerHTML = `<div class="container nav__inner">${logo}
      <ul class="nav__menu" role="list">${NAV.map(n => n.items
        ? `<li class="has-dd"><button class="nav__link" aria-expanded="false"${section === n.key ? ' aria-current="page"' : ""}>${n.label}${icon("chev")}</button>
            <ul class="dd${n.wide ? " dd--wide" : ""}">${n.items.map(([h, l, s, i]) => `<li><a href="${h}"${cur(h)}><span>${l}</span></a></li>`).join("")}</ul></li>`
        : `<li><a class="nav__link" href="${n.href}"${section === n.key ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("")}</ul>
      <div class="nav__cta"><a class="navcta" href="contact.html"><span class="navcta__text">Contact us</span><span class="navcta__arrow">${icon("arrow")}</span></a></div>
      <button class="nav__burger" aria-label="Open menu" aria-controls="drawer" aria-expanded="false"><span></span><span></span></button></div><span class="nav__progress" aria-hidden="true"></span>`;

    // dropdown: hover (desktop), click, keyboard, Esc
    navEl.querySelectorAll(".has-dd").forEach(li => {
      const btn = li.querySelector("button");
      const set = o => { li.classList.toggle("is-open", o); btn.setAttribute("aria-expanded", o); };
      let t; li.addEventListener("mouseenter", () => { clearTimeout(t); set(true); });
      li.addEventListener("mouseleave", () => { t = setTimeout(() => set(false), 120); });
      btn.addEventListener("click", () => set(!li.classList.contains("is-open")));
      li.addEventListener("keydown", e => { if (e.key === "Escape") { set(false); btn.focus(); } });
      li.addEventListener("focusout", e => { if (!li.contains(e.relatedTarget)) set(false); });
    });
    const onScroll = () => navEl.classList.toggle("is-scrolled", scrollY > 24);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    if (Q.get("nav") === "scrolled") navEl.classList.add("is-scrolled");

    // drawer
    const dr = document.createElement("div");
    dr.className = "drawer"; dr.id = "drawer";
    dr.innerHTML = `<div class="drawer__scrim" data-close></div><aside class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
      <div class="drawer__head">${logo}<button class="drawer__close" data-close aria-label="Close menu">${icon("x")}</button></div>
      <div class="drawer__body"><ul class="drawer__list">${NAV.map((n, i) => n.items
        ? `<li style="--i:${i}"><button class="drawer__row" aria-expanded="false">${n.label}${icon("plus")}</button><div class="drawer__sub"><div>${n.items.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}</div></div></li>`
        : `<li style="--i:${i}"><a class="drawer__row" href="${n.href}"${section === n.key ? ' aria-current="page"' : ""}>${n.label}${icon("arrow")}</a></li>`).join("")}</ul></div>
      <div class="drawer__foot"><a class="btn" href="contact.html">Contact us ${icon("arrow")}</a>${socials()}</div></aside>`;
    document.body.appendChild(dr);
    const burger = navEl.querySelector(".nav__burger");
    const open = o => { dr.classList.toggle("is-open", o); burger.setAttribute("aria-expanded", o); document.documentElement.style.overflow = o ? "hidden" : ""; if (o) dr.querySelector(".drawer__close").focus(); else burger.focus(); };
    burger.addEventListener("click", () => open(true));
    dr.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => open(false)));
    dr.addEventListener("keydown", e => e.key === "Escape" && open(false));
    dr.querySelectorAll("button.drawer__row").forEach(b => b.addEventListener("click", () => {
      const o = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", o); b.nextElementSibling.classList.toggle("is-open", o);
    }));
    if (Q.get("drawer") === "open") open(true);
  }

  /* ---------- Footer: call-to-action card + footer card (client reference, 26 Nov) ----------
     Each page can set its own call to action on <footer id="site-footer">:
     data-cta-title, data-cta-text, data-cta-primary="Label|link",
     data-cta-secondary="Label|link", or data-cta="off" to hide it. */
  const ft = document.getElementById("site-footer");
  const pair = v => v ? v.split("|") : null;
  const ctaHTML = o => `<section class="fcta" aria-labelledby="fcta-title">
      <h2 id="fcta-title">${o.title}</h2><p>${o.text}</p>
      <div class="fcta__actions"><a class="btn btn--light" href="${o.primary[1]}">${o.primary[0]}</a>${o.secondary ? `<a class="btn btn--outline-light" href="${o.secondary[1]}">${o.secondary[0]}</a>` : ""}</div>
    </section>`;
  const CTA_DEFAULT = { title: "Ready to start your project?", text: "Tell us what you are planning and the right DPJ company will get back to you.", primary: ["Contact us", "contact.html"] };
  if (ft) {
    const c = D.contact, a = ft.dataset;
    const cta = { title: a.ctaTitle || CTA_DEFAULT.title, text: a.ctaText || CTA_DEFAULT.text, primary: pair(a.ctaPrimary) || CTA_DEFAULT.primary, secondary: pair(a.ctaSecondary) };
    const tel = n => `<a href="tel:${n.replace(/\s/g, "")}">${n}</a>`;
    ft.className = "footer";
    ft.innerHTML = `${a.cta === "off" ? "" : `<div class="container"><div class="fcta-slot">${ctaHTML(cta)}</div></div>`}
      <div class="fpanel"><div class="container">
        <div class="fcard">
          <div class="fcard__top">
            <div class="fcard__brand">${logo}<p>A family-run Sri Lankan group working in construction, piling, transport and steel since 19XX.</p>${socials("socials--plain")}</div>
            <div class="fcard__cols">
              <div><h6>Quick links</h6><ul><li><a href="our-story.html">About Us</a></li><li><a href="projects.html">Projects</a></li><li><a href="blog.html">Insights</a></li><li><a href="careers.html">Careers</a></li><li><a href="contact.html">Contact</a></li></ul></div>
              <div><h6>Subsidiaries</h6><ul>${D.subsidiaries.map(s => `<li><a href="${s.slug}.html">${s.short}</a></li>`).join("")}</ul></div>
              <div><h6>Head office</h6><ul class="fcard__contact">
                <li><span class="mi">${icon("pin")}</span><span>${c.address} <span class="todo">to confirm</span></span></li>
                <li><span class="mi">${icon("phone")}</span><span>${tel(c.phone)}<br>${tel(c.phone2)}</span></li>
                <li><span class="mi">${icon("mail")}</span><a href="mailto:${c.emails.general}">${c.emails.general}</a></li></ul></div>
            </div>
            <div class="fmap"><iframe src="https://maps.google.com/maps?q=${encodeURIComponent(c.map)}&z=13&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="DPJ Group head office on Google Maps"></iframe></div>
          </div>
          <div class="fcard__bar"><span>© 2026 DPJ Group of Companies. All rights reserved.</span><span class="fcard__legal"><a href="https://icons8.com" target="_blank" rel="noopener">Icons by Icons8</a><a href="privacy-policy.html">Privacy Policy</a></span></div>
        </div>
        </div>
      </div>`;
  }
  /* Pages that build their content in JS (project detail) set the call to action here */
  window.UI.setCta = o => {
    const slot = ft && ft.querySelector(".fcta-slot");
    if (slot) slot.innerHTML = ctaHTML({ title: o.title || CTA_DEFAULT.title, text: o.text || CTA_DEFAULT.text, primary: o.primary || CTA_DEFAULT.primary, secondary: o.secondary });
  };

  /* ---------- Colour palette picker (three options for the client to choose from, 26 Nov) ---------- */
  const PALETTES = [["navy", "Navy & orange", ["#1F3A68", "#56657A", "#F28C28"]], ["coal", "Coal & yellow", ["#161616", "#6B6A66", "#F5B800"]], ["forest", "Forest & beige", ["#2F5D3F", "#A9C29F", "#C69C6D"]]];
  if (!Q.has("capture")) {
    const pk = document.createElement("div"); pk.className = "palette"; pk.setAttribute("role", "group"); pk.setAttribute("aria-label", "Colour palette preview");
    pk.innerHTML = `<span class="palette__label">Palette</span>` + PALETTES.map(([k, l, c]) => `<button type="button" data-p="${k}" aria-pressed="false" title="${l}"><i style="background:${c[0]}"></i><i style="background:${c[1]}"></i><i style="background:${c[2]}"></i><span>${l}</span></button>`).join("");
    const set = k => { document.documentElement.dataset.palette = k; try { localStorage.setItem("dpj-palette", k); } catch (e) {} pk.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.p === k)); };
    pk.addEventListener("click", e => { const b = e.target.closest("button"); if (b) set(b.dataset.p); });
    document.body.appendChild(pk); set(document.documentElement.dataset.palette || "navy");
  }

  /* ---------- Inner page header: full-bleed photo behind the title ---------- */
  const PH_BY_SECTION = { about: "construction site", projects: "construction", insights: "office meeting", careers: "team on site", contact: "office", legal: "office" };
  document.querySelectorAll(".page-hero").forEach(h => {
    if (h.querySelector(".page-hero__bg")) return;
    const label = (PH_BY_SECTION[section] || "construction") + " · banner";
    h.insertAdjacentHTML("afterbegin", `<div class="page-hero__bg">${ph(label)}</div>`);
  });

  /* ---------- WhatsApp button (every public page) ---------- */
  if (!document.body.hasAttribute("data-no-wa")) {
    const msg = encodeURIComponent("Hello DPJ Group, I'd like to know more about your services.");
    const wa = document.createElement("a");
    wa.className = "wa"; wa.href = `https://wa.me/${D.contact.whatsapp}?text=${msg}`; wa.target = "_blank"; wa.rel = "noopener";
    wa.setAttribute("aria-label", "Chat with DPJ Group on WhatsApp");
    wa.innerHTML = icon("whatsapp") + `<span class="wa__tip">Chat with us on WhatsApp</span>`;
    document.body.appendChild(wa);
    setTimeout(() => wa.classList.add("pulse"), reduce ? 0 : 5000);
  }

  /* ---------- Shared renderers ---------- */
  UI.projectCard = (p, i = 0) => {
    const s = subOf(p.sub);
    return `<a class="pcard pcard--plain" href="project.html?slug=${p.slug}" data-sub="${p.sub}" data-reveal style="--i:${i % 3}">
      <div class="pcard__media">${ph(`Project photo · ${s.short}`, p.tone)}</div>
      <div class="pcard__meta"><span class="ttl">${icon(s.icon)}<span>${s.short}</span></span><span class="pcard__status" data-status="${p.status.toLowerCase()}">${p.status}</span></div>
      <h4 class="pcard__title">${p.title}</h4>
      <p class="pcard__where">${p.location}, ${p.year}</p></a>`;
  };
  UI.postCard = (p, i = 0) => `<a class="post" href="${p.type === "blog" ? "blog-post" : "news-post"}.html?slug=${p.slug}" data-reveal style="--i:${i % 3}">
      <div class="zoom">${ph(`${p.topic} · photo`, p.tone)}</div>
      <div class="post__meta"><span class="tag ${p.type === "blog" ? "tag--blog" : "tag--news"}">${p.type === "blog" ? "Blog" : "News & CSR"}</span><time datetime="${p.date}">${fmtDate(p.date)}</time></div>
      <h4>${p.title}</h4><p>${words(p.text)}</p><span class="link-arrow"><span>Read more</span>${icon("arrow")}</span></a>`;
  UI.dirCard = ([role, focus, q], i, sub) => `<article class="dcard" data-reveal style="--i:${i % 4}">${ph("Portrait 4:5", ["ink", "steel", "sand", "terra"][i % 4])}
      <div class="dcard__body"><h5>Full Name <span class="todo">to confirm</span></h5><div class="dcard__role">${role}</div>${q ? `<div class="dcard__q">${q}</div>` : ""}
      <details><summary>Short bio ${icon("chev")}</summary><p>${focus ? focus + ". " : ""}Joined DPJ Group in 20XX and has led major ${sub || "group"} projects across Sri Lanka. Biography to be supplied by DPJ.</p></details></div></article>`;

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  UI.observe = (root = document) => { fillPhotos(root); motion(root); root.querySelectorAll("[data-reveal]:not(.is-in)").forEach(el => io.observe(el)); };

  /* ---------- Motion layer (client feedback 26 Nov: more animation everywhere) ----------
     Adds reveals to grids, headings and photos that were not tagged by hand,
     splits section headings into words, unmasks photos as they enter, and runs
     a light parallax on banner photos. Off under reduced motion and ?capture. */
  const still = reduce || Q.has("capture");
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in-view"); io2.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
  const SKIP = ".hero-runway, .hero, .nav, .drawer, .lightbox";
  const STAGGER = ".grid, .pgrid, .caps, .values, .stats, .cta-duo, .fcard__cols, .cdir, .services, .chair-card ul, .hero__figs";
  const AUTO = "main .section-head > div > *, main .section-head > a, main .section-head > div + div, main section h2, main section .lead, main .stat-block, .fcta h2, .fcta p, .fcta__actions, .fcard";
  const splitWords = h => {
    if (h.dataset.split) return; h.dataset.split = "1"; let n = 0;
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement("span"); w.className = "w";
          const inner = document.createElement("span"); inner.style.setProperty("--w", n++); inner.textContent = part;
          w.appendChild(inner); frag.appendChild(w);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && !c.classList.contains("todo") && c.tagName !== "BR") walk(c);
    });
    walk(h);
  };
  function motion(root) {
    if (still) return;
    root.querySelectorAll(STAGGER).forEach(g => { if (g.closest(SKIP)) return; [...g.children].forEach((c, i) => { if (!c.hasAttribute("data-reveal") && !c.closest("[data-reveal]:not(.grid):not(.pgrid)")) { c.setAttribute("data-reveal", ""); c.style.setProperty("--i", i % 6); } }); });
    root.querySelectorAll(AUTO).forEach(el => { if (!el.closest("[data-reveal]") && !el.closest(SKIP)) el.setAttribute("data-reveal", ""); });
    root.querySelectorAll("main section h2, .page-hero h1, .sub-hero h1, .chair-hero h1, .article-hero h1, .fcta h2").forEach(h => { if (h.closest(SKIP)) return; splitWords(h); h.classList.add("words-rise"); io2.observe(h); });
    root.querySelectorAll(".ph").forEach(ph => { if (ph.closest(SKIP) || ph.classList.contains("ph-reveal")) return; ph.classList.add("ph-reveal"); io2.observe(ph); });
  }
  /* parallax on banner photos + scroll progress line in the navbar */
  if (!still) {
    let ticking = false;
    const bar = navEl && navEl.querySelector(".nav__progress");
    const frame = () => {
      ticking = false;
      document.querySelectorAll(".page-hero__bg .ph, .split-bleed__media .ph, .sub-hero__media .ph, .chair-hero__media .ph, .cta-card__big").forEach(el => {
        const r = el.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        el.style.translate = `0 ${((r.top + r.height / 2) - innerHeight / 2) * -0.08}px`;
      });
      if (bar) { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; }
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
    addEventListener("load", frame); frame();
  }

  /* ---------- Count-up numbers ---------- */
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, dur = 1300, t0 = performance.now();
    const f = n => n >= 1000 ? n.toLocaleString("en-US") : n;
    if (reduce) { el.textContent = f(end); return; }
    const tick = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 4))); el.textContent = f(v); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  UI.counters = (root = document) => root.querySelectorAll("[data-count]").forEach(el => {
    if (Q.has("capture")) { const n = +el.dataset.count; el.textContent = n >= 1000 ? n.toLocaleString("en-US") : n; } else co.observe(el);
  });

  /* ---------- Chips: sliding active thumb ---------- */
  UI.chips = (wrap, onPick) => {
    const thumb = document.createElement("span"); thumb.className = "chips__thumb"; wrap.prepend(thumb);
    thumb.style.left = "0";
    const move = (b, instant) => {
      if (instant) thumb.style.transition = "none";
      thumb.style.width = b.offsetWidth + "px"; thumb.style.transform = `translateX(${b.offsetLeft}px)`;
      if (instant) { void thumb.offsetWidth; thumb.style.transition = ""; }
    };
    const pick = (b, silent) => { wrap.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b)); move(b, silent); if (!silent) onPick && onPick(b.dataset.value); };
    wrap.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => pick(b)));
    const re = () => { const a = wrap.querySelector('[aria-pressed="true"]'); a && move(a, true); };
    addEventListener("resize", re); addEventListener("load", re); document.fonts && document.fonts.ready.then(re);
    return pick;
  };

  /* ---------- Lightbox (next / previous / close) ---------- */
  UI.lightbox = items => {
    const lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Image gallery");
    lb.innerHTML = `<button class="icon-btn lightbox__close" aria-label="Close gallery">${icon("x")}</button><button class="icon-btn lightbox__prev" aria-label="Previous image">${icon("arrowLeft")}</button><button class="icon-btn lightbox__next" aria-label="Next image">${icon("arrow")}</button><div class="lightbox__stage"><div class="lb-img"></div><div class="lightbox__bar"><span class="lb-cap"></span><span class="lb-count"></span></div></div>`;
    document.body.appendChild(lb);
    let i = 0;
    const show = n => { i = (n + items.length) % items.length; const it = items[i]; lb.querySelector(".lb-img").innerHTML = ph(it[0], it[1]); lb.querySelector(".lb-cap").textContent = it[0]; lb.querySelector(".lb-count").textContent = `${i + 1} / ${items.length}`; };
    const close = () => { lb.classList.remove("is-open"); document.documentElement.style.overflow = ""; };
    lb.querySelector(".lightbox__close").onclick = close; lb.querySelector(".lightbox__prev").onclick = () => show(i - 1); lb.querySelector(".lightbox__next").onclick = () => show(i + 1);
    lb.addEventListener("click", e => e.target === lb && close());
    addEventListener("keydown", e => { if (!lb.classList.contains("is-open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(i + 1); if (e.key === "ArrowLeft") show(i - 1); });
    return n => { show(n); lb.classList.add("is-open"); document.documentElement.style.overflow = "hidden"; lb.querySelector(".lightbox__close").focus(); };
  };

  document.addEventListener("DOMContentLoaded", () => { UI.observe(); UI.counters(); });
  if (document.readyState !== "loading") { UI.observe(); UI.counters(); }
})();
