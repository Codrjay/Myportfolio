/* Case study pages: theme toggle, contents rail, reveal, lightbox, GoatCounter.
   GoatCounter events from these pages:
     build-for-me-<slug> (case-<slug>)   the "Build for me" buttons
     demo-<slug> (case-<slug>)           demo links
     book-call / email / external links  same names as the home page */
(function(){
  var root = document.documentElement;
  var slug = document.body.getAttribute("data-slug") || "projects";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme (same key as the home page) */
  var tb = document.getElementById("themeBtn");
  function setLabel(){ if(tb) tb.setAttribute("aria-label", root.getAttribute("data-theme")==="dark" ? "Switch to light mode" : "Switch to dark mode"); }
  setLabel();
  if(tb) tb.addEventListener("click", function(){
    var t = root.getAttribute("data-theme")==="dark" ? "light" : "dark";
    root.setAttribute("data-theme", t);
    try{ localStorage.setItem("ej-theme", t); }catch(e){}
    setLabel();
  });

  /* Year */
  var y = document.getElementById("yr"); if(y) y.textContent = new Date().getFullYear();

  /* Contents rail: highlight the chapter in view */
  var links = [].slice.call(document.querySelectorAll(".rail a[href^='#']"));
  if(links.length && "IntersectionObserver" in window){
    var map = {};
    links.forEach(function(a){ map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ links.forEach(function(a){ a.classList.remove("on"); }); var a = map[e.target.id]; if(a) a.classList.add("on"); } });
    }, {rootMargin:"-30% 0px -60% 0px"});
    Object.keys(map).forEach(function(id){ var s = document.getElementById(id); if(s) io.observe(s); });
  }

  /* Reveal on scroll */
  var rv = [].slice.call(document.querySelectorAll(".rv"));
  if(reduce || !("IntersectionObserver" in window)){ rv.forEach(function(el){ el.classList.add("in"); }); }
  else {
    var ro = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); e.target.classList.remove("pre"); ro.unobserve(e.target); } }); }, {threshold:.15});
    rv.forEach(function(el){ ro.observe(el); });
  }

  /* Videos: play only while on screen */
  [].slice.call(document.querySelectorAll("video[data-auto]")).forEach(function(v){
    if(reduce || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var p = v.play(); if(p && p.catch) p.catch(function(){}); } else v.pause(); }); }, {threshold:.3}).observe(v);
  });

  /* Lightbox for screenshots */
  var lb = document.getElementById("lb");
  if(lb){
    var lbImg = lb.querySelector("img"), last = null;
    document.addEventListener("click", function(e){
      var b = e.target.closest("[data-zoom]");
      if(b){ last = b; lbImg.src = b.getAttribute("data-zoom"); lbImg.alt = b.getAttribute("data-alt") || ""; lb.hidden = false; lb.querySelector("button").focus(); return; }
      if(e.target === lb || e.target.closest("#lb button")){ lb.hidden = true; if(last) last.focus(); }
    });
    document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !lb.hidden){ lb.hidden = true; if(last) last.focus(); } });
  }

  /* GoatCounter: page view + click events */
  var GC_CODE = "codrjay"; /* dashboard: codrjay.goatcounter.com */
  if(!GC_CODE || GC_CODE === "GOATCOUNTER_CODE") return;
  var s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + GC_CODE + ".goatcounter.com/count");
  document.head.appendChild(s);

  function eventName(a){
    if(a.hasAttribute("data-build")) return "build-for-me-" + slug;
    var h = a.getAttribute("href") || "";
    if(/calendly\.com|\/book\//.test(h)) return "book-call";
    if(/demos\/shopboss/.test(h)) return "demo-shopboss";
    if(/demos\/myfin/.test(h)) return "demo-myfin";
    if(/selar\.com\/([\w]+)/.test(h)) return "buy-" + h.match(/selar\.com\/([\w]+)/)[1];
    if(/^mailto:/.test(h)) return "email";
    if(/github\.com/.test(h)) return "github";
    if(/drive\.google\.com/.test(h)) return "open-document";
    if(/linkedin\.com\/pulse/.test(h)) return "read-article";
    if(/linkedin\.com\/in\//.test(h)) return "social-linkedin";
    if(a.hasAttribute("data-next")) return "next-project";
    return null;
  }
  document.addEventListener("click", function(e){
    var a = e.target.closest("a[href]"); if(!a) return;
    var name = eventName(a);
    if(!name || !window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({path: name + " (case-" + slug + ")", title: a.textContent.replace(/\s+/g, " ").trim().slice(0, 60), event: true});
  }, true);
})();
