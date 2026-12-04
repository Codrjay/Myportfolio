/* Site error capture for the private analytics portal.
   Sends broken scripts, failed images/videos and failed promises to GoatCounter
   as events named "error-js: ...", "error-asset: ..." or "error-promise: ...".
   No cookies, no personal data. Skips browsers excluded with #toggle-goatcounter.
   Load it in <head>, before other scripts, so it catches their errors too. */
(function(){
  var MAX = 5, sent = {}, n = 0, queue = [];
  function skip(){ try { return localStorage.getItem("skipgc") === "t"; } catch(e){ return false; } }
  function short(u){
    u = String(u || "");
    try { var x = new URL(u, location.href); u = (x.host === location.host ? "" : x.host) + x.pathname; } catch(e){}
    return u.replace(/^\/Myportfolio/, "") || "/";
  }
  function flush(){
    var gc = window.goatcounter;
    if(!gc || !gc.count){ return false; }
    while(queue.length){ try { gc.count(queue.shift()); } catch(e){} }
    return true;
  }
  function report(kind, msg, where){
    if(n >= MAX || skip()) return;
    msg = String(msg || "unknown").replace(/\s+/g, " ").slice(0, 90);
    var path = "error-" + kind + ": " + msg + (where ? " (" + where + ")" : "");
    if(sent[path]) return;
    sent[path] = 1; n++;
    queue.push({path: path.slice(0, 180), title: "on " + short(location.pathname), event: true});
    if(!flush()){
      var tries = 0, t = setInterval(function(){ if(flush() || ++tries > 40) clearInterval(t); }, 500);
    }
  }
  window.addEventListener("error", function(e){
    var el = e.target;
    if(el && el !== window && el.tagName){
      /* an image, video, script or stylesheet failed to load */
      var src = el.currentSrc || el.src || el.href || "";
      if(src) report("asset", el.tagName.toLowerCase() + " " + short(src), short(location.pathname));
      return;
    }
    var file = e.filename ? short(e.filename) + ":" + (e.lineno || 0) : "";
    if(e.message === "Script error." && !file) return; /* third party noise with no detail */
    report("js", e.message, file);
  }, true);
  window.addEventListener("unhandledrejection", function(e){
    var r = e.reason;
    report("promise", (r && (r.message || r.toString())) || "rejected", short(location.pathname));
  });
})();
