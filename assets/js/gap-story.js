/* Decision Gap bridge story (4 Dec 2026).
   An owner walks a five-plank bridge. Each plank has a hole sized by the share of
   the 131 questions that got stuck at that stage. Blue planks fill each hole.
   Plays once when scrolled into view, Replay button, reduced motion shows the end state.
   Markup target: <div class="gs" data-gap-story></div> */
(function () {
  var STAGES = [
    { n: "Sense", v: 47, q: "What is going on?" },
    { n: "Interpret", v: 6 },
    { n: "Decide", v: 34, q: "What should I do?" },
    { n: "Act", v: 2 },
    { n: "Communicate", v: 11 }
  ];
  var NS = "http://www.w3.org/2000/svg";
  var W = 1000, DECK = 268, L = 70, R = 930, SEC = (R - L) / 5, MAXH = 132;
  var SPEED = 300; // units per second

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3); }
  function clamp(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }

  var uid = 0;
  function build(root) {
    var id = "gs" + (++uid);
    var big = root.clientWidth > 0 && root.clientWidth < 620;
    if (big) root.classList.add("big");
    var BH = big ? 92 : 62, BY = big ? 30 : 60;
    var svg = el("svg", { viewBox: "0 0 " + W + (big ? " 360" : " 440"), class: "gs-svg", role: "img", "aria-labelledby": id + "T " + id + "D" });
    el("title", { id: id + "T" }, svg, "The Decision Gap: where 131 owner questions got stuck");
    el("desc", { id: id + "D" }, svg, "An owner walks across a bridge with five planks: Sense, Interpret, Decide, Act and Communicate. Each plank has a hole sized by the share of questions stuck there: Sense 47 percent, Interpret 6, Decide 34, Act 2, Communicate 11. The owner stops at Sense and Decide, blue planks fill the holes, and the owner reaches a decision.");

    // gorge, cliffs and water
    el("rect", { x: L, y: DECK, width: R - L, height: 440 - DECK, class: "gs-void" }, svg);
    el("rect", { x: 0, y: DECK, width: L + 2, height: 440 - DECK, class: "gs-cliff" }, svg);
    el("rect", { x: R - 2, y: DECK, width: W - R + 2, height: 440 - DECK, class: "gs-cliff" }, svg);

    // rail
    el("path", { d: "M" + L + " " + (DECK - 46) + " H" + R, class: "gs-rail" }, svg);
    for (var p = 0; p <= 5; p++) el("path", { d: "M" + (L + p * SEC) + " " + (DECK - 46) + " V" + DECK, class: "gs-post" }, svg);

    var holes = [], fills = [], pcts = [], bubbles = [];
    STAGES.forEach(function (s, i) {
      var x0 = L + i * SEC, cx = x0 + SEC / 2;
      var h = Math.max(6, MAXH * s.v / 47), hl = cx - h / 2, hr = cx + h / 2;
      var hot = !!s.q;
      // planks either side of the hole
      el("rect", { x: x0 + 3, y: DECK, width: hl - x0 - 3, height: 16, rx: 3, class: "gs-plank" }, svg);
      el("rect", { x: hr, y: DECK, width: x0 + SEC - 3 - hr, height: 16, rx: 3, class: "gs-plank" }, svg);
      // the hole
      el("rect", { x: hl, y: DECK, width: h, height: 16, class: "gs-hole" }, svg);
      var f = el("rect", { x: hl - 2, y: DECK - 2, width: h + 4, height: 20, rx: 3, class: "gs-fill" }, svg);
      holes.push({ l: hl, r: hr, hot: hot, w: h });
      fills.push(f);
      // labels
      pcts.push(el("text", { x: cx, y: DECK + (big ? 72 : 76), "text-anchor": "middle", class: "gs-pct" + (hot ? " hot" : "") }, svg, s.v + "%"));
      el("text", { x: cx, y: DECK + 112, "text-anchor": "middle", class: "gs-name" }, svg, s.n);
      if (hot) {
        var g = el("g", { class: "gs-bubble" }, svg);
        var r = el("rect", { y: BY, height: BH, rx: BH / 2 }, g);
        var t = el("text", { y: BY + BH / 2 + (big ? 14 : 10), "text-anchor": "middle" }, g, s.q);
        var tail = el("path", { d: "" }, g);
        bubbles.push({ g: g, r: r, t: t, tail: tail, cx: hl - 30 });
      }
    });

    // finish
    var flag = el("g", { class: "gs-flag", transform: "translate(" + (R + 26) + " " + DECK + ")" }, svg);
    el("path", { d: "M0 0 V-92", class: "gs-pole" }, flag);
    el("path", { d: "M0 -92 L36 -80 L0 -68 Z", class: "gs-pennant" }, flag);

    el("text", { x: 30, y: 36, class: "gs-mono" }, svg, "WHERE 131 OWNER QUESTIONS GOT STUCK");
    var endTxt = el("text", { x: R + 52, y: 36, "text-anchor": "end", class: "gs-end" }, svg, "Decision made");

    // owner (feet at 0,0)
    var owner = el("g", { class: "gs-owner" }, svg);
    var body = el("g", {}, owner);
    var legA = el("path", { d: "M0 -30 L0 0", class: "gs-leg" }, body);
    var legB = el("path", { d: "M0 -30 L0 0", class: "gs-leg" }, body);
    el("rect", { x: -11, y: -68, width: 22, height: 42, rx: 11, class: "gs-torso" }, body);
    el("circle", { cx: 0, cy: -82, r: 11, class: "gs-head" }, body);
    var mark = el("text", { x: 0, y: -102, "text-anchor": "middle", class: "gs-q" }, body, "?");

    root.appendChild(svg);
    if (root.hasAttribute("data-names")) {
      var ol = document.createElement("ol"); ol.className = "gs-names";
      STAGES.forEach(function (s) {
        var li = document.createElement("li"); if (s.q) li.className = "hot";
        li.innerHTML = "<span></span><b></b>"; li.firstChild.textContent = s.n; li.lastChild.textContent = s.v + "%";
        ol.appendChild(li);
      });
      root.appendChild(ol);
    }

    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "gs-replay"; btn.textContent = "Replay";
    btn.setAttribute("aria-label", "Replay the bridge story");
    root.appendChild(btn);

    // size bubbles to their text
    bubbles.forEach(function (b) {
      var w = 0;
      try { w = b.t.getComputedTextLength(); } catch (e) {}
      if (!w) w = b.t.textContent.length * 14;
      var bw = w + 52, x = Math.min(Math.max(b.cx - bw / 2, 10), W - bw - 10);
      b.r.setAttribute("x", x); b.r.setAttribute("width", bw);
      b.t.setAttribute("x", x + bw / 2);
      var ty = BY + BH - 1;
      b.tail.setAttribute("d", "M" + (b.cx - 12) + " " + ty + " L" + b.cx + " " + (ty + 22) + " L" + (b.cx + 12) + " " + ty + " Z");
    });

    // timeline: walk segments with stops at the hot holes
    var START = 24, END = R + 6, segs = [], t = 0.5, x = START;
    holes.forEach(function (h, i) {
      var stop = h.l - 18;
      if (h.hot) {
        segs.push({ t0: t, t1: t + (stop - x) / SPEED, x0: x, x1: stop }); t += (stop - x) / SPEED; x = stop;
        h.ask = t; h.fill = t + 0.9; t += 1.6;
      } else {
        h.fill = t + (h.l - 40 - x) / SPEED;
      }
    });
    segs.push({ t0: t, t1: t + (END - x) / SPEED, x0: x, x1: END }); t += (END - x) / SPEED;
    var TOTAL = t + 0.3, DONE = t;

    function ownerX(tt) {
      if (tt <= segs[0].t0) return { x: START, moving: false };
      for (var i = 0; i < segs.length; i++) {
        var s = segs[i];
        if (tt < s.t0) return { x: s.x0, moving: false };
        if (tt <= s.t1) return { x: s.x0 + (s.x1 - s.x0) * ((tt - s.t0) / (s.t1 - s.t0)), moving: true };
      }
      return { x: END, moving: false };
    }

    function render(tt) {
      var o = ownerX(tt), ph = o.moving ? Math.sin(tt * 16) : 0;
      owner.setAttribute("transform", "translate(" + o.x.toFixed(1) + " " + DECK + ")" + (big ? " scale(1.45)" : ""));
      body.setAttribute("transform", "translate(0 " + (-Math.abs(ph) * 3).toFixed(2) + ")");
      legA.setAttribute("d", "M0 -30 L" + (ph * 9).toFixed(1) + " 0");
      legB.setAttribute("d", "M0 -30 L" + (-ph * 9).toFixed(1) + " 0");
      var asking = false;
      holes.forEach(function (h, i) {
        var k = ease((tt - h.fill) / 0.45);
        fills[i].style.opacity = k;
        fills[i].setAttribute("transform", "translate(0 " + ((1 - k) * -150).toFixed(1) + ")");
        pcts[i].classList.toggle("lit", tt >= h.fill);
      });
      var bi = 0;
      holes.forEach(function (h) {
        if (!h.hot) return;
        var b = bubbles[bi++], vis = clamp((tt - h.ask) / 0.2) * (1 - clamp((tt - h.fill - 0.5) / 0.25));
        b.g.style.opacity = vis;
        b.g.setAttribute("transform", "translate(0 " + ((1 - vis) * 10).toFixed(1) + ")");
        if (tt > h.ask && tt < h.fill + 0.4) asking = true;
      });
      mark.style.opacity = asking ? 1 : 0;
      var e = ease((tt - DONE) / 0.5);
      flag.style.opacity = 0.25 + 0.75 * e;
      endTxt.style.opacity = e;
    }

    var raf = 0, t0 = 0, played = false;
    function frame(now) {
      var tt = (now - t0) / 1000;
      render(Math.min(tt, TOTAL));
      if (tt < TOTAL) raf = requestAnimationFrame(frame);
      else root.classList.add("done");
    }
    function play() {
      cancelAnimationFrame(raf); root.classList.remove("done");
      played = true; t0 = performance.now(); raf = requestAnimationFrame(frame);
    }
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.gsRender = render; root.gsTotal = TOTAL; // used for video frames
    if (reduce) { render(TOTAL); root.classList.add("done"); btn.hidden = true; return; }
    render(0);
    btn.addEventListener("click", play);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        // plays each time it comes back into view; re-arms only once it has fully left the screen
        es.forEach(function (en) {
          if (en.intersectionRatio >= 0.55 && !played) play();
          else if (!en.isIntersecting) played = false;
        });
      }, { threshold: [0, 0.55] });
      io.observe(root);
    } else play();
  }

  function init() {
    var nodes = document.querySelectorAll("[data-gap-story]");
    for (var i = 0; i < nodes.length; i++) if (!nodes[i].firstChild) build(nodes[i]);
  }
  window.gapStory = init;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
