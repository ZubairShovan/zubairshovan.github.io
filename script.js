(() => {
  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // nav border on scroll
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  document.getElementById("yr").textContent = new Date().getFullYear();

  // reveal on scroll
  const targets = document.querySelectorAll(".card, .tool, .skill, .timeline > li, .pub, .edu, .cert, .stat, .sec-lead, blockquote, .awards div, h2");
  targets.forEach(t => t.classList.add("reveal"));
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    targets.forEach(t => io.observe(t));
  } else targets.forEach(t => t.classList.add("in"));

  // animated counters
  const counters = document.querySelectorAll("[data-count]");
  const run = el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1200;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = v.toLocaleString("en-US") + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window && !reduce) {
    const co = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { run(e.target); co.unobserve(e.target); }
    }), { threshold: 0.6 });
    counters.forEach(c => co.observe(c));
  }

  // terminal typing (static text is the no-JS / reduced-motion fallback)
  const term = document.getElementById("term");
  const full = term.dataset.static;
  const paint = text => {
    term.innerHTML = text.split("\n").map(l =>
      l.startsWith("$ ") ? '<span class="c">$</span> ' + l.slice(2).replace(/&/g, "&amp;").replace(/</g, "&lt;")
                         : l.replace(/&/g, "&amp;").replace(/</g, "&lt;")).join("\n");
  };
  if (reduce) { paint(full); return; }
  paint(""); let i = 0;
  const step = () => {
    i += 2; paint(full.slice(0, i));
    term.insertAdjacentHTML("beforeend", '<span class="caret"></span>');
    if (i < full.length) setTimeout(step, full[i] === "\n" ? 140 : 16);
  };
  step();
})();
