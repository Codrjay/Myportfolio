/* Decision Gap bridge story (v2, 4 Dec 2026).
   Left cliff: You, lost. Middle: the Decision Gap. A Business Intelligence bridge builds
   across it, the owner walks over and arrives at a confident decision.
   Plays when scrolled into view, replays each time it comes back, Replay button,
   reduced motion shows the end state. Markup target: <div class="gs" data-gap-story></div> */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var W = 1000, GL = 270, GR = 730, PLANKS = 9;

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3); }
  function easeIO(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  var uid = 0;
  function build(root) {
    var id = "gs" + (++uid);
    var big = root.clientWidth > 0 && root.clientWidth < 620;
    if (big) root.classList.add("big");
    var DECK = big ? 400 : 300, H = big ? 590 : 480, SC = big ? 1.3 : 1;

    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, class: "gs-svg", role: "img", "aria-labelledby": id + "T " + id + "D" });
    el("title", { id: id + "T" }, svg, "The Decision Gap, and the bridge across it");
    el("desc", { id: id + "D" }, svg, "On the left, you: lost, not sure what to do. In the middle, the Decision Gap. A bridge called Business Intelligence builds across the gap, and you walk over it to a confident decision on the other side.");

    // gap and cliffs
    el("rect", { x: GL, y: DECK, width: GR - GL, height: H - DECK, class: "gs-void" }, svg);
    el("path", { d: "M0 " + DECK + " H" + GL + " V" + H + " H0 Z", class: "gs-cliff" }, svg);
    el("path", { d: "M" + GR + " " + DECK + " H" + W + " V" + H + " H" + GR + " Z", class: "gs-cliff" }, svg);
    el("path", { d: "M0 " + DECK + " H" + GL, class: "gs-edge" }, svg);
    el("path", { d: "M" + GR + " " + DECK + " H" + W, class: "gs-edge" }, svg);
    var gapLbl = el("text", { x: (GL + GR) / 2, y: H - (big ? 36 : 32), "text-anchor": "middle", class: "gs-gap" }, svg, "The Decision Gap");

    // bridge: planks, rail, label
    var pw = (GR - GL) / PLANKS, planks = [];
    for (var i = 0; i < PLANKS; i++) {
      planks.push(el("rect", { x: GL + i * pw + 2, y: DECK, width: pw - 4, height: 18, rx: 3, class: "gs-plank" }, svg));
    }
    var rail = el("path", { d: "M" + (GL - 6) + " " + (DECK - 50) + " H" + (GR + 6), class: "gs-rail", pathLength: 1 }, svg);
    var posts = [];
    for (var j = 0; j <= 4; j++) {
      var px = GL + j * (GR - GL) / 4;
      posts.push(el("path", { d: "M" + px + " " + (DECK - 50) + " V" + DECK, class: "gs-post" }, svg));
    }
    var biG = el("g", { class: "gs-bi" }, svg);
    el("text", { x: (GL + GR) / 2, y: DECK + (big ? 74 : 62), "text-anchor": "middle", class: "gs-bi-t" }, biG, "Business Intelligence");
    if (!big) el("text", { x: (GL + GR) / 2, y: DECK + 92, "text-anchor": "middle", class: "gs-bi-s" }, biG, "your own numbers, made clear");

    // labels at each end
    var yM = big ? 44 : 46, yB = big ? 112 : 98, yS1 = big ? 162 : 134, yS2 = big ? 204 : 162;
    var left = el("g", { class: "gs-side left" }, svg);
    el("text", { x: 30, y: yM, class: "gs-mono" }, left, "YOU, TODAY");
    el("text", { x: 30, y: yB, class: "gs-big" }, left, "Lost.");
    el("text", { x: 30, y: yS1, class: "gs-sub" }, left, "Not sure what");
    el("text", { x: 30, y: yS2, class: "gs-sub" }, left, "to do next");
    var right = el("g", { class: "gs-side right" }, svg);
    el("text", { x: W - 30, y: yM, "text-anchor": "end", class: "gs-mono" }, right, "YOU, AFTER");
    el("text", { x: W - 30, y: yB, "text-anchor": "end", class: "gs-big gs-win" }, right, "Confident.");
    el("text", { x: W - 30, y: yS1, "text-anchor": "end", class: "gs-sub" }, right, "A clear decision,");
    el("text", { x: W - 30, y: yS2, "text-anchor": "end", class: "gs-sub" }, right, "backed by numbers");

    // flag on the right
    var flag = el("g", { class: "gs-flag", transform: "translate(" + (W - 70) + " " + DECK + ")" }, svg);
    el("path", { d: "M0 0 V-96", class: "gs-pole" }, flag);
    el("path", { d: "M0 -96 L38 -83 L0 -70 Z", class: "gs-pennant" }, flag);

    // owner (feet at 0,0)
    var owner = el("g", { class: "gs-owner" }, svg);
    var body = el("g", {}, owner);
    var legA = el("path", { d: "M0 -30 L0 0", class: "gs-leg" }, body);
    var legB = el("path", { d: "M0 -30 L0 0", class: "gs-leg" }, body);
    el("rect", { x: -11, y: -68, width: 22, height: 42, rx: 11, class: "gs-torso" }, body);
    el("circle", { cx: 0, cy: -82, r: 11, class: "gs-head" }, body);
    var qm = el("text", { x: 0, y: -104, "text-anchor": "middle", class: "gs-q" }, body, "?");
    var tick = el("path", { d: "M-9 -112 L-2 -104 L11 -120", class: "gs-tick" }, body);

    root.appendChild(svg);
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "gs-replay"; btn.textContent = "Replay";
    btn.setAttribute("aria-label", "Replay the bridge story");
    root.appendChild(btn);

    // timeline (seconds)
    var X0 = big ? 230 : 215, X1 = W - 110;
    var T_BUILD = 0.9, T_PLANK = 0.16, T_BUILT = T_BUILD + PLANKS * T_PLANK + 0.3;
    var T_WALK = T_BUILT + 0.35, WALK = (X1 - X0) / 260, T_ARRIVE = T_WALK + WALK, TOTAL = T_ARRIVE + 0.8;

    function render(t) {
      // bridge builds plank by plank
      planks.forEach(function (p, i) {
        var k = ease((t - T_BUILD - i * T_PLANK) / 0.3);
        p.style.opacity = k;
        p.setAttribute("transform", "translate(0 " + ((1 - k) * 40).toFixed(1) + ")");
      });
      var r = easeIO((t - T_BUILD) / (PLANKS * T_PLANK + 0.2));
      rail.style.strokeDashoffset = (1 - r).toFixed(3);
      posts.forEach(function (p, i) { p.style.opacity = r > 0.001 && r >= i / 4 - 0.001 ? 1 : 0; });
      biG.style.opacity = ease((t - T_BUILT + 0.2) / 0.4);
      gapLbl.style.opacity = 1 - 0.55 * ease((t - T_BUILT) / 0.5);

      // owner walks across once the bridge is built
      var w = (t - T_WALK) / WALK, moving = w > 0 && w < 1;
      var x = X0 + (X1 - X0) * easeIO(w);
      var ph = moving ? Math.sin(t * 15) : 0;
      owner.setAttribute("transform", "translate(" + x.toFixed(1) + " " + DECK + ") scale(" + SC + ")");
      body.setAttribute("transform", "translate(0 " + (-Math.abs(ph) * 3).toFixed(2) + ")");
      legA.setAttribute("d", "M0 -30 L" + (ph * 9).toFixed(1) + " 0");
      legB.setAttribute("d", "M0 -30 L" + (-ph * 9).toFixed(1) + " 0");

      var a = ease((t - T_ARRIVE) / 0.45);
      qm.style.opacity = 1 - ease((t - T_WALK) / 0.4);
      tick.style.opacity = a;
      left.style.opacity = 1 - 0.5 * ease((t - T_WALK) / 0.6);
      right.style.opacity = 0.35 + 0.65 * a;
      flag.style.opacity = 0.3 + 0.7 * a;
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
    root.gsRender = render; root.gsTotal = TOTAL; // used for preview videos
    if (reduce) { render(TOTAL); root.classList.add("done"); btn.hidden = true; return; }
    render(0);
    btn.addEventListener("click", play);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        // plays each time it comes back into view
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
