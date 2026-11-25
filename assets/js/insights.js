/* Blog and News & CSR – one shared template (FRD: "must be same design and same layout")
   body[data-type] = blog | news ; body[data-view] = list | detail                       */
(function () {
  const D = DPJ, { icon, ph, fmtDate, words } = UI, Q = new URLSearchParams(location.search);
  const type = document.body.dataset.type, view = document.body.dataset.view;
  const meta = type === "blog"
    ? { title: "Blog", intro: "Articles from our engineers and site teams.", list: "blog.html", item: "blog-post.html", tag: "tag--blog", label: "Blog" }
    : { title: "News & CSR", intro: "Company news and our community projects.", list: "news.html", item: "news-post.html", tag: "tag--news", label: "News & CSR" };
  const all = D.posts.filter(p => p.type === type).sort((a, b) => b.date.localeCompare(a.date));
  // pad list with extra sample cards so the grid + paging read realistically
  const extra = all.map((p, i) => ({ ...p, slug: p.slug + "-" + (i + 2), date: p.date.replace(/^2026/, "2025"), tone: ["sand", "steel", "terra"][i % 3] }));
  const posts = [...all, ...extra];
  const crumbs = last => `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${icon("chevR")}<span>Insights</span>${icon("chevR")}${last}</nav>`;
  const main = document.getElementById("main");

  if (view === "list") {
    document.title = `${meta.title} | DPJ Group of Companies`;
    const [feat, ...rest] = posts;
    main.innerHTML = `
<section class="page-hero on-dark"><div class="container">${crumbs(`<span aria-current="page">${meta.title}</span>`)}
  <p class="eyebrow">Insights</p><h1>${meta.title}</h1><p class="lead">${meta.intro}</p></div></section>
<section class="section"><div class="container">
  <div class="chips" style="margin-bottom:56px" role="navigation" aria-label="Insights"><a class="chip" href="blog.html" aria-pressed="${type === "blog"}" style="text-decoration:none">Blog</a><a class="chip" href="news.html" aria-pressed="${type === "news"}" style="text-decoration:none">News & CSR</a></div>
  ${Q.get("state") === "empty" ? `<div class="empty"><div class="empty__icon">${icon("news")}</div><h4>No posts yet</h4><p>Check back soon for new ${meta.title.toLowerCase()} updates.</p><a class="btn btn--dark" href="index.html">Back to home</a></div>` : `
  <a class="feature-post post" href="${meta.item}?slug=${feat.slug}" data-reveal>
    <div class="zoom">${ph(feat.topic + " · featured photo", feat.tone)}</div>
    <div><div class="post__meta"><span class="tag ${meta.tag}">${feat.topic}</span><time datetime="${feat.date}">${fmtDate(feat.date)}</time></div>
      <h2>${feat.title}</h2><p style="font-size:var(--fs-p)">${words(feat.text)}</p><span class="link-arrow"><span>Read article</span>${icon("arrow")}</span></div>
  </a>
  <div class="grid grid-3" style="row-gap:56px">${rest.map((p, i) => UI.postCard({ ...p, type }, i).replace(/<span class="tag [^"]+">[^<]+<\/span>/, `<span class="tag ${meta.tag}">${p.topic}</span>`)).join("")}</div>
  <div class="load-more"><div class="load-more__bar"><span style="width:${Math.round(posts.length / (posts.length + 6) * 100)}%"></span></div><small>You've viewed ${posts.length} of ${posts.length + 6} posts</small><button class="btn btn--outline" onclick="this.classList.add('is-loading')">Load more <span class="spinner"></span></button></div>`}
</div></section>`;
  } else {
    const p = posts.find(x => x.slug === Q.get("slug")) || posts[0];
    document.title = `${p.title} | ${meta.title} | DPJ Group`;
    const related = posts.filter(x => x !== p).slice(0, 3);
    main.innerHTML = `<div class="read-progress" id="rp"></div>
<article>
  <header class="article-hero"><div class="container"><div class="article" style="max-width:960px">
    ${crumbs(`<a href="${meta.list}">${meta.title}</a>`).replace(/crumbs"/, 'crumbs" style="color:var(--sand-600)"')}
    <div class="post__meta" style="margin-top:8px"><span class="tag ${meta.tag}">${p.topic}</span><time datetime="${p.date}">${fmtDate(p.date)}</time></div>
    <h1>${p.title}</h1>
    <div class="meta"><span>By DPJ Group</span><span>·</span><span>4 min read</span>
      <span class="share" style="margin-left:auto"><span class="caption">Share</span>${["facebook", "linkedin"].map(s => `<a class="icon-btn" href="#" aria-label="Share on ${s}">${icon(s)}</a>`).join("")}<button class="icon-btn" aria-label="Copy link">${icon("route")}</button></span></div>
  </div></div>
  <div class="container"><div style="max-width:1120px;margin:0 auto">${ph("Primary image · 21:9", p.tone)}</div></div></header>
  <div class="container section"><div class="article">
    <p class="lead">${p.text}</p>
    <p>Every project at DPJ starts with careful planning. Our teams visit the site, study the ground and talk to the people who will use the finished structure. That early work saves time and cost later. <span class="todo">body to confirm</span></p>
    <p>On site, daily briefings cover safety and the day's work. Supervisors record quality checks at every stage, and problems are raised with the site engineer the same day.</p>
    <figure>${ph("In-article image · 16:9", "steel")}<figcaption>Our team on site <span class="todo">caption to confirm</span></figcaption></figure>
    <h3>What it means for our clients</h3>
    <p>When piling, steel and transport come from the same group, there are fewer handovers between contractors and fewer gaps in the programme.</p>
    <div class="quote-xl" style="margin:40px 0"><blockquote>“The way we work hasn't changed in fifty years. We just have better tools.”</blockquote></div>
    <p>For more on this ${type === "blog" ? "topic" : "story"}, contact our team.</p>
    <div class="gallery-2">${ph("Gallery image 1", "sand")}${ph("Gallery image 2", "terra")}</div>
    <div class="article-foot"><a class="btn btn--outline" href="${meta.list}">${icon("arrowLeft")} Back to ${meta.title}</a>
      <span class="share"><span class="caption">Share this</span>${["facebook", "linkedin"].map(s => `<a class="icon-btn" href="#" aria-label="Share on ${s}">${icon(s)}</a>`).join("")}</span></div>
  </div></div>
</article>
<section class="section section--subtle"><div class="container">
  <div class="section-head"><div><p class="eyebrow">Keep reading</p><h2>Related posts</h2></div><a class="btn btn--dark" href="${meta.list}">All ${meta.title}</a></div>
  <div class="grid grid-3">${related.map((r, i) => UI.postCard({ ...r, type }, i)).join("")}</div>
</div></section>`;
    const rp = document.getElementById("rp");
    addEventListener("scroll", () => { const h = document.documentElement; rp.style.setProperty("--p", (scrollY / (h.scrollHeight - innerHeight)) * 100 + "%"); }, { passive: true });
  }
  UI.observe();
})();
