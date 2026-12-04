/* Shared layout + behaviour for every page. Content comes from js/photos.js */
(function () {
  const A = window.AONA;
  const page = document.body.dataset.page;
  const img = (folder, file) => `images/${folder}/${file}`;
  const fileOf = (p) => (typeof p === "string" ? p : p.file);
  const capOf = (p) => (typeof p === "string" ? "" : p.caption || "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const icons = {
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7.3c-.1-1.6-.4-3-1.6-4.2S17.6 1.6 16 1.5c-1.7-.1-6.4-.1-8 0-1.6.1-3 .4-4.2 1.6S2.2 5.8 2.1 7.3c-.1 1.7-.1 6.4 0 8 .1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.7.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.3.2-8zm-2.1 9.8a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7A3.2 3.2 0 0 1 6.6 3.9c1.3-.5 4.3-.4 5.7-.4s4.4-.1 5.7.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><path d="M14 8V6c0-.9.6-1.1 1-1.1h2.6V1H14C10.3 1 9.5 3.7 9.5 5.5V8H7v4h2.5v11h4.6V12h3.3l.4-4H14z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a8.2 8.2 0 0 0 3.8 1.2V6.7z"/></svg>'
  };
  const socialLinks = Object.entries(A.social)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${k}">${icons[k] || k}</a>`)
    .join("");

  /* ---------- Header ---------- */
  const catLinks = A.categories.map((c) => `<a href="gallery.html?c=${c.slug}">${esc(c.title)}</a>`).join("");
  const header = document.createElement("header");
  header.className = "site-header" + (page === "home" ? " transparent" : "");
  header.innerHTML = `
    <a class="logo" href="index.html">AONA<small>Photography</small></a>
    <button class="menu-toggle" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav class="nav">
      <a href="index.html" class="${page === "home" ? "active" : ""}">Home</a>
      <div class="dropdown">
        <a href="portfolio.html" class="${page === "portfolio" || page === "gallery" ? "active" : ""}">Portfolio</a>
        <div class="dropdown-menu">${catLinks}</div>
      </div>
      <a href="about.html" class="${page === "about" ? "active" : ""}">About</a>
      <a href="book.html" class="${page === "book" ? "active" : ""}">Pricing &amp; Booking</a>
      <a href="contact.html" class="${page === "contact" ? "active" : ""}">Contact</a>
    </nav>`;
  document.body.prepend(header);
  header.querySelector(".menu-toggle").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  header.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => document.body.classList.remove("menu-open")));
  if (page === "home") {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Footer ---------- */
  const pool = [];
  for (let r = 0; pool.length < 6 && r < 20; r++)
    A.categories.forEach((c) => { if (c.photos[r] && pool.length < 6) pool.push([c, c.photos[r]]); });
  const strip = pool.map(([c, p]) =>
    `<a href="gallery.html?c=${c.slug}"><img loading="lazy" src="${img(c.slug, fileOf(p))}" alt="${esc(c.title)}"></a>`).join("");
  const footer = document.createElement("footer");
  footer.innerHTML = `
    <div class="instagram-strip">${strip}</div>
    <div class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="logo">AONA<small>Photography</small></div>
            <p>${esc(A.tagline)}. Available for graduations, portraits, birthday shoots, family sessions and events.</p>
            <div class="socials">${socialLinks}</div>
          </div>
          <div>
            <h4>Portfolio</h4>
            <ul>${A.categories.map((c) => `<li><a href="gallery.html?c=${c.slug}">${esc(c.title)}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li><a href="mailto:${esc(A.email)}">${esc(A.email)}</a></li>
              <li><a href="tel:${esc(A.phone.replace(/\s/g, ""))}">${esc(A.phone)}</a></li>
              <li>${esc(A.location)}</li>
              <li style="margin-top:14px"><a href="book.html" class="btn btn-light" style="padding:10px 22px">Book a session</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} ${esc(A.brand)}. All images are copyright and may not be used without permission.</span>
          <a href="#top">Back to top &uarr;</a>
        </div>
      </div>
    </div>`;
  document.body.append(footer);
  document.body.id = "top";

  /* ---------- Home ---------- */
  const slides = document.getElementById("hero-slides");
  if (slides) {
    const dots = document.getElementById("hero-dots");
    slides.innerHTML = A.hero.map((f, i) => `<div class="hero-slide${i ? "" : " active"}" style="background-image:url('${img("hero", f)}')"></div>`).join("");
    dots.innerHTML = A.hero.map((_, i) => `<button aria-label="Slide ${i + 1}" class="${i ? "" : "active"}"></button>`).join("");
    const s = slides.children, d = dots.children;
    let cur = 0, timer;
    const go = (n) => {
      s[cur].classList.remove("active"); d[cur].classList.remove("active");
      cur = (n + s.length) % s.length;
      s[cur].classList.add("active"); d[cur].classList.add("active");
    };
    const start = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 5500); };
    [...d].forEach((b, i) => b.addEventListener("click", () => { go(i); start(); }));
    if (s.length > 1) start();
  }

  const cards = document.getElementById("category-grid");
  if (cards) {
    cards.innerHTML = A.categories.map((c) => `
      <a class="category-card reveal" href="gallery.html?c=${c.slug}">
        <img loading="lazy" src="${img(c.slug, c.cover || fileOf(c.photos[0]))}" alt="${esc(c.title)}">
        <div class="label"><span>${c.photos.length} photos</span><h3>${esc(c.title)}</h3></div>
      </a>`).join("");
  }

  /* ---------- Gallery (single category or everything) ---------- */
  const gallery = document.getElementById("gallery");
  if (gallery) {
    const slug = new URLSearchParams(location.search).get("c");
    const cat = A.categories.find((c) => c.slug === slug);
    const filters = document.getElementById("filters");
    if (filters) {
      filters.innerHTML = `<a href="portfolio.html" class="${cat ? "" : "active"}">All</a>` +
        A.categories.map((c) => `<a href="gallery.html?c=${c.slug}" class="${cat === c ? "active" : ""}">${esc(c.title)}</a>`).join("");
    }

    let items;
    if (cat) {
      document.title = `${cat.title} | ${A.brand}`;
      document.getElementById("g-title").textContent = cat.title;
      document.getElementById("g-intro").textContent = cat.intro || "";
      items = cat.photos.map((p) => ({ src: img(cat.slug, fileOf(p)), cap: capOf(p), alt: cat.title }));
      const i = A.categories.indexOf(cat), n = A.categories.length;
      const prev = A.categories[(i - 1 + n) % n], next = A.categories[(i + 1) % n];
      const nav = document.getElementById("gallery-nav");
      if (nav) nav.innerHTML = `<a href="gallery.html?c=${prev.slug}">&larr; ${esc(prev.title)}</a><a href="gallery.html?c=${next.slug}">${esc(next.title)} &rarr;</a>`;
    } else {
      items = A.categories.flatMap((c) => c.photos.map((p) => ({ src: img(c.slug, fileOf(p)), cap: capOf(p) || c.title, alt: c.title })));
    }

    gallery.innerHTML = items.map((it, i) =>
      `<figure data-i="${i}"><img loading="lazy" src="${it.src}" alt="${esc(it.alt)}">${it.cap ? `<figcaption>${esc(it.cap)}</figcaption>` : ""}</figure>`).join("");
    gallery.querySelectorAll("img").forEach((im) => {
      if (im.complete) im.classList.add("loaded");
      else im.addEventListener("load", () => im.classList.add("loaded"));
    });

    /* Lightbox */
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<button class="lb-close" aria-label="Close">&times;</button><button class="lb-prev" aria-label="Previous">&#8249;</button><img alt=""><button class="lb-next" aria-label="Next">&#8250;</button><div class="lb-count"></div>`;
    document.body.append(lb);
    const lbImg = lb.querySelector("img"), lbCount = lb.querySelector(".lb-count");
    let idx = 0;
    const show = (n) => {
      idx = (n + items.length) % items.length;
      lbImg.src = items[idx].src; lbImg.alt = items[idx].alt;
      lbCount.textContent = `${idx + 1} / ${items.length}`;
    };
    const open = (n) => { show(n); lb.classList.add("open"); document.body.style.overflow = "hidden"; };
    const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
    gallery.addEventListener("click", (e) => { const f = e.target.closest("figure"); if (f) open(+f.dataset.i); });
    lb.querySelector(".lb-close").onclick = close;
    lb.querySelector(".lb-prev").onclick = (e) => { e.stopPropagation(); show(idx - 1); };
    lb.querySelector(".lb-next").onclick = (e) => { e.stopPropagation(); show(idx + 1); };
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    let tx = 0;
    lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
  }

  /* ---------- Pricing ---------- */
  const pricing = document.getElementById("pricing");
  if (pricing && A.pricing) {
    pricing.innerHTML = A.pricing.map((p) => `
      <div class="price-card reveal">
        <span class="eyebrow">${esc(p.subtitle || "")}</span>
        <h3>${esc(p.title)}</h3>
        <div class="price">${esc(p.price)}<small>${esc(p.unit || "")}</small></div>
        <ul>${(p.details || []).map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
        <a class="btn" href="${esc(p.href || "#booking")}">${esc(p.cta || "Book now")}</a>
      </div>`).join("");
  }

  /* ---------- Booking calendar ---------- */
  const booking = document.getElementById("booking");
  if (booking) {
    const url = (A.booking && A.booking.url || "").trim();
    if (/^https:\/\//.test(url)) {
      booking.innerHTML = `<iframe src="${esc(url)}" title="Book a session with ${esc(A.brand)}" loading="lazy"></iframe>`;
    } else {
      booking.innerHTML = `<div class="booking-empty"><h3>Online booking is coming soon</h3>
        <p>In the meantime, send me your date and the kind of session you'd like, and I'll confirm availability.</p>
        <a href="contact.html" class="btn">Send an enquiry</a></div>`;
    }
  }

  /* ---------- Contact details + form ---------- */
  document.querySelectorAll("[data-email]").forEach((el) => { el.textContent = A.email; el.href = "mailto:" + A.email; });
  document.querySelectorAll("[data-phone]").forEach((el) => { el.textContent = A.phone; el.href = "tel:" + A.phone.replace(/\s/g, ""); });
  document.querySelectorAll("[data-location]").forEach((el) => (el.textContent = A.location));
  document.querySelectorAll("[data-socials]").forEach((el) => (el.innerHTML = socialLinks));
  const typeSelect = document.getElementById("type");
  if (typeSelect) typeSelect.innerHTML = `<option value="">Choose one…</option>` + A.categories.map((c) => `<option>${esc(c.title)}</option>`).join("") + `<option>Other</option>`;

  const form = document.getElementById("contact-form");
  if (form) {
    // Every enquiry is emailed to you by FormSubmit (formsubmit.co).
    form.action = A.formEndpoint || `https://formsubmit.co/${A.email}`;
    form.method = "POST";
    const hidden = { _subject: "New booking enquiry from your website", _template: "table", _honey: "" };
    Object.entries(hidden).forEach(([k, v]) => {
      const i = document.createElement("input");
      i.type = k === "_honey" ? "text" : "hidden"; i.name = k; i.value = v;
      if (k === "_honey") { i.style.display = "none"; i.tabIndex = -1; i.autocomplete = "off"; }
      form.append(i);
    });
    form.addEventListener("submit", () => {
      const f = new FormData(form);
      form.querySelector('[name="_subject"]').value =
        `New booking enquiry: ${f.get("type") || "Photography"} from ${f.get("name") || "a visitor"}`;
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 }) : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
})();
