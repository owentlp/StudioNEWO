/* ============================================================
   SHARED TOP-RIGHT MENU
   A single dropdown panel that lives in the top-right corner on every page.
   Projects are grouped into collapsible CATEGORIES (Lighting, Seating, Audio,
   ...), then plain Materials / About / Contact links beneath.

   HOW A PROJECT FINDS ITS CATEGORY
   It reads the letter prefix off the project's own `code` field in
   js/projects-data.js - TRAK is "L01.1", so it lands under Lighting; OMNI is
   "AU01.1", so it lands under Audio. There is deliberately NO second list of
   "which project goes where" to keep in sync: set the code correctly and the
   menu sorts itself. Add a project, it appears under the right heading with
   nothing else to edit.

   TO ADD A PROJECT   add its key to PROJECT_ORDER below (and to PROJECTS in
                      js/projects-data.js). Order within a category follows
                      PROJECT_ORDER, so keep that list most-recent-first.
   TO ADD A CATEGORY  add a row to CATEGORIES below. The key is the letter
                      prefix used in `code`, the value is the word shown in the
                      menu. Keep the words single, plain, and lowercase-looking
                      (the CSS uppercases them) - "Lighting", not "Lighting &
                      Lamps". Order in this object IS the order in the menu.
   A category with no projects in it never renders, so listing a category you
   have not designed for yet is harmless.

   OPEN/CLOSED BEHAVIOUR
   Categories start collapsed, except the one holding the project you are
   currently looking at - so a project page opens with its siblings already
   visible, and the home/about/contact pages get a short, calm menu. If there
   is only one category in total, it starts open (a lone collapsed dropdown is
   just a button that hides the whole site).

   Requires js/projects-data.js to be loaded first (for PROJECTS). If it is not
   present, the panel still wires up with just the Materials/About/Contact links
   so the menu never ends up empty.
   Toggled by #burger (and the footer .foot-burger on project pages).
   ============================================================ */
/* THEME: js/theme.js (in every page's <head>) picks light or dark and holds the
   ?theme= test switch (19 Nov 2026; it used to live here). */
(function(){

  // Letter prefix of the `code` field -> the word shown in the menu.
  // Order here is the order they appear. See js/projects-data.js for what each
  // letter means (that file is the source of truth for the numbering scheme).
  var CATEGORIES = {
    "L":  "Lighting",
    "S":  "Seating",
    "AU": "Audio",
    "H":  "Appliances",
    "A":  "Accessories",
    "J":  "Jewellery",
    "X":  "Other"
  };
  var UNCATEGORIZED = "Other";   // where a project with a missing/odd code goes

  // every project, most recent first. This sets the order WITHIN each category.
  var PROJECT_ORDER = ["tape", "trak", "halo", "omni", "flow", "loots", "neb"];

  /* Top-level pages under the projects, in menu order. on:false keeps a page
     out of the menu while it has no content yet (the page itself still exists
     at its URL). Jewelry and Photography switch on when their data lands. */
  var EXTRA_PAGES = [
    { href:"all-projects.html", label:"All projects", on:true },   // 19 Nov 2026 (Owen, A4 final: "All projects may also be linked from the home page and the menu")
    { href:"solutions.html",   label:"Solutions",   on:true  },
    { href:"solutions.html#services", label:"Services", on:true  },  // on 2 Nov (site review Q1): a client looking for "services" finds the word
    { href:"jewelry.html",     label:"Jewellery",   on:false },
    { href:"photography.html", label:"Photography", on:false },
    { href:"materials.html",   label:"Materials",   on:true  },
    { href:"about.html",       label:"About",       on:true  },
    { href:"contact.html",     label:"Contact",     on:true  },
    { href:"ntv/",             label:"NTV",         on:true  }   // 11 Dec 2026 (Owen: "it should be in the menu"); opens on its code box
  ];

  function esc(s){ return (s == null ? "" : String(s)).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  /* ============================================================
     WARMING THE NEXT PAGE  (window.NEWO_WARM)
     ------------------------------------------------------------
     Lives here because menu.js is the one script every page loads, so the
     version numbers below exist in exactly one place. index.html's dock uses
     it too - see warmProject() there.

     TWO TIERS, AND THE ORDER IS THE POINT.

     TIER 1, on contact: everything the next page's LOADING SCREEN needs before
     it can show anything - the stylesheet, the shared scripts, the loader's own
     three.js/STL chain, and then the document itself. In practice most of that
     is already in cache (index and project.html run the same loading screen, so
     whichever page you are on already fetched it) and a warmed URL that is
     already cached costs nothing. It is listed anyway so the loader is always
     first in the queue rather than last, including from the pages that do not
     run one - about, contact, materials, 404.

     TIER 2, only after the pointer has stayed put for DWELL_MS: the heavy
     per-project payload, which on TRAK is a 772KB GLB plus the ~700KB
     model-viewer library. Deliberately NOT started on contact. Sweeping across
     the dock hits four cards in half a second and each one would otherwise
     queue a megabyte; worse, a click at 100ms would leave that megabyte
     downloading against the page it is trying to open, which is exactly the
     stutter this is supposed to prevent. Dwelling is the real intent signal, so
     tier 2 waits for it and is cancelled outright if the pointer leaves first.

     rel=prefetch (never preload) throughout: it is the lowest priority the
     browser has, so none of this can compete with what the current page is
     still doing. Everything is deduped for the life of the page.

     KEEP THESE ?v= NUMBERS IN STEP with the <script>/<link> tags in the HTML
     pages. A stale one warms a URL the next page never asks for, which is
     worse than not warming at all.
     ============================================================ */
  var NEWO_WARM = (function(){
    var seen = {};
    function link(href){
      if(!href || seen[href]) return; seen[href] = 1;
      var l = document.createElement("link");
      l.rel = "prefetch"; l.href = href;
      document.head.appendChild(l);
    }
    // ordered: stylesheet, shared scripts, then the loading animation's own
    // chain. loader3d.worker.js and loader3d-core.js are fetched by the worker
    // rather than by a script tag, but a prefetch lands in the same HTTP cache
    // the worker reads from.
    /* Every script the NEXT page needs before it can render, in the order it
       wants them. menu.js, projects-data.js and image-sizes.js were missing
       from this list while materials-data.js - which only two pages load - was
       on it, so the three files every page actually needs were the ones not
       being warmed. */
    var SHELL = [
      "css/style.css?v=93",
      "js/projects-data.js?v=53",
      "js/image-sizes.js?v=19",
      "js/main.js?v=9",
      "js/menu.js?v=93",
      "js/theme.js?v=1",
      "js/loader3d.js?v=20",
      "js/loader3d-core.js?v=2",
      "js/loader3d-mesh.js?v=2",
      "js/loader3d.worker.js?v=7"
    ];
    /* only materials.html and project.html load this one, so it is warmed with
       the page that needs it rather than on every hover anywhere. */
    var MATERIALS_DATA = "js/materials-data.js?v=14";
    var PROJECT_JS = "js/project.js?v=38";   // the product page script (2026-11-03)
    var MV_LIB  = "js/vendor/model-viewer.min.js?v=2";
    var MODEL_V = "?v=4";      // must match the model-viewer data-src in project.html
    var MECH_V  = "?v=37";     // must match the mechanism iframe src in js/project.js
    var DWELL_MS = 400;

    function shell(){ SHELL.forEach(link); }

    function heavy(key, p){
      if(!p) return;
      link(MATERIALS_DATA);        // project pages resolve their material chips from it
      link(PROJECT_JS);
      if(p.mechanism && /\.html?$/i.test(p.mechanism)) link("projects/"+key+"/"+p.mechanism+MECH_V);
      var glb = p.modelRender || p.model;
      if(glb){ link("projects/"+key+"/"+glb+MODEL_V); link(MV_LIB); }
    }

    /* el is the thing being hovered, so tier 2 can be called off the moment the
       pointer leaves it. Safe to call repeatedly - link() dedupes and the
       timer is per call, so a re-entered card just schedules another tier 2
       that finds everything already warmed. */
    function project(el, key){
      shell();
      link(encodeURIComponent(key) + ".html");
      var P = projects(), p = P[key];
      if(!p || !el) return;
      var t = setTimeout(function(){ heavy(key, p); }, DWELL_MS);
      function cancel(){
        clearTimeout(t);
        el.removeEventListener("pointerleave", cancel);
        el.removeEventListener("blur", cancel);
      }
      el.addEventListener("pointerleave", cancel);
      el.addEventListener("blur", cancel);
    }

    // a plain page (materials / about / contact): shell, then the document
    function page(href){
      shell();
      if(/^materials\.html/.test(href)) link(MATERIALS_DATA);
      link(href);
    }

    return { shell: shell, project: project, page: page };
  })();
  window.NEWO_WARM = NEWO_WARM;

  function projects(){ return (typeof PROJECTS !== "undefined") ? PROJECTS : {}; }

  /* Same reason as the guard at the top of project.html: a bare P[key] test
     also matches inherited Object.prototype keys, so ?p=__proto__ would pick a
     category off Object.prototype. Harmless here, but keep the two consistent
     so neither drifts back to the unsafe form. */
  function known(P, key){ return !!key && Object.prototype.hasOwnProperty.call(P, key); }

  /* Pull the category label off a project's code. Codes look like "L01.1" or
     "AU01.1", so the prefix is the leading run of letters. Two-letter prefixes
     (AU) must be tested before one-letter ones (A) or "AU01.1" would match
     Accessories, hence the explicit length check rather than a loop over the
     CATEGORIES keys in object order. */
  function categoryOf(p){
    var code = (p && typeof p.code === "string") ? p.code.trim() : "";
    var m = code.match(/^([A-Za-z]+)/);
    if(!m) return UNCATEGORIZED;
    var prefix = m[1].toUpperCase();
    if(CATEGORIES[prefix]) return CATEGORIES[prefix];
    // a longer prefix than we know about: fall back to its first letter
    if(prefix.length > 1 && CATEGORIES[prefix.charAt(0)]) return CATEGORIES[prefix.charAt(0)];
    return UNCATEGORIZED;
  }

  /* Group PROJECT_ORDER into { label: [keys] }, keeping CATEGORIES order for
     the groups and PROJECT_ORDER order inside each one. */
  function grouped(){
    var P = projects(), buckets = {}, labels = [];
    PROJECT_ORDER.forEach(function(key){
      var p = P[key];
      if(!p) return;
      var label = categoryOf(p);
      if(!buckets[label]){ buckets[label] = []; }
      buckets[label].push(key);
    });
    // declared order first, then anything unexpected, then Other last
    Object.keys(CATEGORIES).forEach(function(prefix){
      var label = CATEGORIES[prefix];
      if(buckets[label] && labels.indexOf(label) === -1) labels.push(label);
    });
    Object.keys(buckets).forEach(function(label){
      if(labels.indexOf(label) === -1) labels.push(label);
    });
    return { labels: labels, buckets: buckets };
  }

  /* Each project has its own page now (trak.html, neb.html, ...), so the key
     comes off <body data-project>. The ?p= form is still read for
     project.html itself, which forwards to the clean URL. */
  function currentKey(){
    var d = document.body && document.body.getAttribute("data-project");
    if(d) return d;
    try { return new URLSearchParams(location.search).get("p") || ""; }
    catch(e){ return ""; }
  }

  function build(overlay){
    var g = grouped();
    var P = projects();
    var here = currentKey();
    var openLabel = "";
    if(known(P, here)) openLabel = categoryOf(P[here]);
    /* OFF a project page there is no "current" category, and every one of them
       used to start collapsed - so opening the menu on the home page showed
       four category words and three links, and you had to expand something
       before a single piece of work was visible. The menu's job on a portfolio
       is to show the work, and with five projects across four categories the
       panel is short enough to open them all. On a PROJECT page the behaviour
       is unchanged: its own category opens and the others stay folded, so the
       panel stays focused on where you are.
       2 Nov 2026 (site review Q2): every category is open on every page,
       project pages included. With five products in four groups, a folded
       group cost one more click to learn the other products exist. The heads
       stay, and still fold on a click. */
    var openAll = true;

    var html = '<nav class="menu-nav">';

    g.labels.forEach(function(label, i){
      var keys = g.buckets[label];
      var id = "menu-cat-" + i;
      var isOpen = openAll || (label === openLabel);
      var items = keys.map(function(key){
        var p = P[key];
        var isHere = (key === here);
        return '<a href="' + encodeURIComponent(key) + '.html"' +
               (isHere ? ' class="is-here" aria-current="page"' : '') + '>' +
               esc(p.title || key.toUpperCase()) + '</a>';
      }).join("");

      html +=
        '<div class="menu-cat' + (isOpen ? ' open' : '') + '">' +
          '<button type="button" class="menu-head" aria-expanded="' + (isOpen ? 'true' : 'false') + '" aria-controls="' + id + '">' +
            '<span class="menu-head-label">' + esc(label) + '</span>' +
            '<span class="menu-head-mark" aria-hidden="true"></span>' +
          '</button>' +
          '<div class="menu-cat-wrap" id="' + id + '">' +
            '<div class="menu-cat-list">' + items + '</div>' +
          '</div>' +
        '</div>';
    });

    html +=
        '<div class="menu-links">' +
          EXTRA_PAGES.filter(function(x){ return x.on; }).map(function(x){
            var here = location.pathname.replace(/^.*\//, "") === x.href;
            return '<a href="' + x.href + '"' + (here ? ' class="is-here" aria-current="page"' : '') + '>' + esc(x.label) + '</a>';
          }).join("") +
        '</div>' +
      '</nav>';

    overlay.className = "menu-panel";
    overlay.setAttribute("role", "navigation");
    overlay.setAttribute("aria-label", "Main menu");
    overlay.innerHTML = html;
  }

  function init(){
    var overlay = document.getElementById("menu-overlay");
    if(!overlay) return;
    build(overlay);

    /* hover-to-warm on the menu's own links, through the shared NEWO_WARM
       above: the loading screen's chain first, then the page, then (only if the
       pointer settles) that project's model and mechanism. Materials / About /
       Contact get the shell and their document; they have no loading screen and
       no heavy assets, so there is no tier 2 for them.
       Delegated on pointerover rather than bound per link because the panel is
       rebuilt from data and the footer burger can open it on project pages. */
    overlay.addEventListener("pointerover", function(e){
      var a = e.target.closest && e.target.closest("a[href]");
      if(!a) return;
      var href = a.getAttribute("href") || "";
      var m = href.match(/^([a-z0-9_-]+)\.html$/i);
      if(m && Object.prototype.hasOwnProperty.call(projects(), m[1])){
        NEWO_WARM.project(a, m[1]);
      } else if(/^(materials|about|contact|solutions|all-projects|jewelry|photography)\.html/.test(href)){
        NEWO_WARM.page(href);
      }
    });

    // category dropdowns. Handled here rather than with a checkbox/details
    // hack so the panel keeps its own markup and the arrow state stays in one
    // place. Clicking an already-open category closes it; several can be open
    // at once (no accordion), since the panel is short and forcing one open at
    // a time makes comparing two categories annoying.
    overlay.addEventListener("click", function(e){
      var head = e.target.closest && e.target.closest(".menu-head");
      if(!head) return;
      e.preventDefault();
      e.stopPropagation();                 // don't let the outside-click handler see this
      var cat = head.parentNode;
      var open = !cat.classList.contains("open");
      cat.classList.toggle("open", open);
      head.setAttribute("aria-expanded", open ? "true" : "false");
    });

    /* FOCUS IS NEVER LOST (2026-11-03, review 2 Nov (2) finding 7). The closed
       panel is visibility:hidden, so a link inside it that still holds focus
       is dropped by the browser and the next Tab starts again from the top of
       the page. Whenever the panel closes with focus inside it (Escape, or a
       link to a place on this same page), focus goes back to the burger that
       opened it. Both burgers carry aria-expanded / aria-controls. */
    var opener = null;
    function burgers(){ return Array.prototype.slice.call(document.querySelectorAll("#burger, .foot-burger")); }
    function setMenu(open, from){
      var hadFocus = overlay.contains(document.activeElement);
      overlay.classList.toggle("open", open);
      if(open && from) opener = from;
      burgers().forEach(function(btn){
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.setAttribute("aria-controls", "menu-overlay");
        btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");   // review 14 Nov E2
      });
      document.documentElement.classList.toggle("menu-open", open);         // review 14 Nov C8: no page scroll under the panel on touch
      if(!open && hadFocus){
        var back = (opener && document.contains(opener)) ? opener : document.getElementById("burger");
        if(back){ try { back.focus({ preventScroll:true }); } catch(e){ back.focus(); } }
      }
    }

    // one delegated click listener handles the header burger, the footer
    // burger (added dynamically on project pages), link clicks, and clicks
    // outside the panel.
    document.addEventListener("click", function(e){
      var toggle = e.target.closest("#burger, .foot-burger");
      if(toggle){ e.preventDefault(); setMenu(!overlay.classList.contains("open"), toggle); return; }
      if(!overlay.classList.contains("open")) return;
      if(e.target.closest(".menu-head")) return;                           // category toggle, panel stays open
      var link = e.target.closest("#menu-overlay a");
      if(link){                                                            // followed a link
        setMenu(false);
        // a link to a place on THIS page (SERVICES from Solutions): focus goes
        // to that place, where the reader now is, not back to the burger
        if(link.hash && link.pathname === location.pathname && link.search === location.search && link.host === location.host){
          var dest = document.getElementById(decodeURIComponent(link.hash.slice(1)));
          if(dest) setTimeout(function(){
            if(!dest.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(dest.tagName)) dest.setAttribute("tabindex", "-1");
            try { dest.focus({ preventScroll:true }); } catch(err){ dest.focus(); }
          }, 0);
        }
        return;
      }
      if(!e.target.closest("#menu-overlay")) setMenu(false);               // clicked outside
    });
    document.addEventListener("keydown", function(e){
      if(e.key === "Escape" && overlay.classList.contains("open")) setMenu(false);
    });
    /* Review 14 Nov 2026 (E2, WCAG 2.4.11): Tab out of the open panel closes it,
       so focus never lands on a link hidden under the panel. The burgers count
       as inside (they open and close it). */
    document.addEventListener("focusin", function(e){
      if(!overlay.classList.contains("open")) return;
      if(overlay.contains(e.target) || (e.target.closest && e.target.closest("#burger, .foot-burger"))) return;
      setMenu(false);
    });

    var b = document.getElementById("burger");
    if(b){ b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", "menu-overlay"); }
    // the footer burger is built late on some pages: label it once it exists
    function labelFoot(){ burgers().forEach(function(btn){ if(!btn.hasAttribute("aria-expanded")){ btn.setAttribute("aria-expanded", overlay.classList.contains("open") ? "true" : "false"); btn.setAttribute("aria-controls", "menu-overlay"); } }); }
    labelFoot(); window.addEventListener("load", labelFoot);
  }

  /* ---- FOOTER NOTE -----------------------------------------------------
     One line under the footer marks on every page that has a footer: year,
     email, Instagram, privacy. Added here because menu.js is the one script
     every page loads; project pages build their footer late, so this runs at
     DOMContentLoaded and again after load. */
  function footNote(){
    var feet = document.querySelectorAll(".site-foot");
    for(var i = 0; i < feet.length; i++){
      if(feet[i].querySelector(".foot-note")) continue;
      /* two halves, one each side of the wordmark, on the wordmark's own line
         (css/style.css .foot-note): the footer gains no height */
      var l = document.createElement("div"), r = document.createElement("div");
      l.className = "foot-note fn-l"; r.className = "foot-note fn-r";
      l.innerHTML = '&copy; ' + new Date().getFullYear() + ' <span class="fn-s">Studio </span>NEWO<span class="fn-x">, Toronto</span>';
      r.innerHTML = '<a href="mailto:owen@studionewo.com">Email</a>' +
        '<span class="sep">/</span><a href="https://www.instagram.com/studio.newo" target="_blank" rel="noopener">Instagram</a>' +
        '<span class="sep">/</span><a href="contact.html#privacy">Privacy</a>';
      feet[i].appendChild(l); feet[i].appendChild(r);
    }
  }
  if(document.readyState !== "loading") footNote(); else document.addEventListener("DOMContentLoaded", footNote);
  window.addEventListener("load", function(){ footNote(); setTimeout(footNote, 1500); });

  /* ---- VISITOR COUNT (GoatCounter) -----------------------------------
     Free, no cookies, no personal data: it records the page, the referrer and
     the screen size, nothing else. OFF until a code is set:
       1. sign up at goatcounter.com and pick a code, e.g. "studionewo"
       2. put it between the quotes below and bump menu.js ?v= on every page
     The numbers are then at https://<code>.goatcounter.com.
     Sent as a plain image request (GoatCounter's documented pixel), so no
     third-party script is loaded. Skipped for bots, previews, localhost and
     for you when the address has ?nocount (it remembers that in this browser). */
  var GOATCOUNTER = "studionewo";   // numbers: https://studionewo.goatcounter.com
  (function(){
    if(!GOATCOUNTER) return;
    try {
      if(/[?&]nocount\b/.test(location.search)) localStorage.setItem("newo-nocount", "1");
      if(localStorage.getItem("newo-nocount")) return;
    } catch(e){}
    if(/^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === "file:") return;
    if(navigator.webdriver || /bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)) return;
    if(document.visibilityState === "prerender") return;
    var q = "p=" + encodeURIComponent(location.pathname) +
            "&t=" + encodeURIComponent(document.title) +
            "&r=" + encodeURIComponent(document.referrer) +
            "&s=" + encodeURIComponent([screen.width, screen.height, window.devicePixelRatio || 1].join(",")) +
            "&rnd=" + Math.random().toString(36).slice(2);
    new Image().src = "https://" + GOATCOUNTER + ".goatcounter.com/count?" + q;
  })();

  if(document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();

/* ============================================================
   THE LOGO ON SCREEN: EVEN JOINS (Owen's pick, 13 Nov 2026, option 3 "Even
   join, light" of docs/LOGO_OPTIONS_2026-11-13.html; built 16 Nov 2026).

   The mark is a square with its inscribed circle knocked out, so at the middle
   of each side the ink thins to nothing. Drawn small, the browser's smoothing
   broke the outline there, by a different amount on each side (measured 16 Nov:
   1 to 10 screen pixels missing, and at 125% and 150% display scaling the
   45px mark is 56.25 and 67.5 screen pixels wide, so its outer edges went
   soft as well).

   The rule Owen picked: the circle is drawn a hairline smaller, by a different
   amount at each size, so the middle of each side is the same light grey
   (about 20% ink) at every size; and the mark sits on whole screen pixels, so
   all four sides come out alike and the outer edges stay sharp. At 45px the
   circle is 99.4% of the square, at 90px 99.7%; the bigger the mark, the
   nearer the true squared circle. The master files and the paths written in
   the pages stay the exact squared circle: this only changes how the mark is
   drawn on a screen, and with JavaScript off the exact mark shows. The page
   scripts that copy the header mark into the footer copy it as it is; fit()
   then gives the copy its own drawing.

   It covers the header logo, the footer logo and the flat loading mark. Not
   the wordmark or the burger (no thin joins).
   EVERYWHERE ELSE (Owen, 16 Nov 2026: "I want the updated logo with connected
   sides to be applied everywhere, tab icons and the site"): the tab and app
   icons follow the same rule in tools/make-icons.py (logo/favicon.svg carries
   its 16px value); the 3D loading logo is built with its three bores a
   hairline narrower by tools/bake-logo-mesh.py; the share card
   (logo/og-card.jpg) and the CV marks (tools/cv/cv.html) are drawn the same way.
   ============================================================ */
(function(){
  "use strict";
  var VB = 280.89, TARGET = 0.2, SEL = ".site-home svg, .foot-home svg, #loader svg.ld-logo";
  var cache = {};
  /* ink in the screen pixel at the middle of a side, for a circle of radius R
     (in screen pixels) in a square N pixels wide */
  function joinInk(N, R){
    var odd = N % 2, s = 0, n = 32;
    for(var k = 0; k < n; k++){
      var u = odd ? -0.5 + (k + 0.5) / n : (k + 0.5) / n;
      var t = N / 2 - Math.sqrt(Math.max(0, R * R - u * u));
      s += t < 0 ? 0 : t > 1 ? 1 : t;
    }
    return s / n;
  }
  /* the circle, as a share of the square, that gives TARGET at N pixels */
  function ratio(N){
    if(cache[N]) return cache[N];
    var lo = 0.8, hi = 1;
    for(var i = 0; i < 30; i++){ var m = (lo + hi) / 2; if(joinInk(N, m * N / 2) < TARGET) hi = m; else lo = m; }
    return (cache[N] = (lo + hi) / 2);
  }
  /* HOW IT IS DRAWN. Not as one path with the circle as a hole: Chrome draws
     that thin join wrongly at some scales (measured 16 Nov: a solid line at 2x,
     nothing on two sides at 1.5x). An ink square under a mask with the circle
     in it is drawn right at every scale (exactly 20% on all four sides at 1x,
     1.25x, 2x and 3x). It is still a knock-out: whatever is behind the mark
     shows through the circle, and the ink is currentColor.
     THE BOX is a whole number of CSS pixels (a size such as 45.33px cannot be
     held exactly and the mark came out a pixel short at 1.5x); the mark is
     drawn in its top left corner at exactly N screen pixels by the viewBox. */
  var uid = 0;
  function build(svg, N, boxDev){
    var c = VB / 2, R = (ratio(N) * c).toFixed(3), id = "nl-mask-" + (++uid);
    var side = (VB * boxDev / N).toFixed(4);
    svg.setAttribute("viewBox", "0 0 " + side + " " + side);
    svg.setAttribute("preserveAspectRatio", "xMinYMin meet");
    svg.style.overflow = "visible";
    svg.innerHTML =
      '<defs><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="' + VB + '" height="' + VB + '">' +
        '<rect width="' + VB + '" height="' + VB + '" fill="#fff"/><circle cx="' + c + '" cy="' + c + '" r="' + R + '" fill="#000"/></mask></defs>' +
      '<rect width="' + VB + '" height="' + VB + '" fill="currentColor" mask="url(#' + id + ')"/>';
  }
  function isMark(svg){
    return svg.getAttribute("data-newo-mark") === "1" || svg.getAttribute("viewBox") === "0 0 " + VB + " " + VB;
  }
  function fitOne(svg){
    if(!svg || !isMark(svg)) return;
    var box = svg.parentElement; if(!box) return;
    var dpr = window.devicePixelRatio || 1;
    var css = box.clientWidth || box.getBoundingClientRect().width;
    if(!css) return;
    svg.setAttribute("data-newo-mark", "1");
    // 1. the mark is a whole number of screen pixels wide, in a box a whole number of CSS pixels wide
    var N = Math.max(8, Math.round(css * dpr));
    var boxCss = Math.ceil(N / dpr - 0.001), key = N + "/" + boxCss + "/" + dpr;
    // 2. the circle for this size (svg.__nl is lost on a copy, so the footer's copy is built again with its own mask)
    if(svg.__nl !== key){
      svg.style.width = boxCss + "px"; svg.style.height = boxCss + "px";
      build(svg, N, boxCss * dpr);
      svg.__nl = key;
    }
    /* 3. whole screen pixels: nothing to do. The browser already places an
       SVG's box on whole screen pixels when it paints it; with the box a whole
       number of pixels wide (1) the mark lands exactly on the grid. A nudge
       added here was applied on top of the browser's own and put the footer
       mark part-way across a pixel (measured 16 Nov 2026).
       17 Nov 2026 (evening review, M2: "footer logo loses two joins at 125,
       150, 175 percent"): that is only seen with EMULATED scaling (a test
       browser's deviceScaleFactor), which draws the footer mark one pixel
       short (56 x 55). With real display scaling (Chromium started with
       --force-device-scale-factor, which is what Windows at 125 or 150
       percent is) header and footer show all four joins, 18 to 31 percent
       ink, on about, trak, contact and solutions at 100, 125, 150, 175 and
       200 percent (40 of 40). A layout nudge to whole device pixels was
       tried and changed neither result, so it is not here. Measure the logo
       with real scaling only. */
    if(svg.style.transform) svg.style.transform = "";
  }
  function fit(){
    Array.prototype.forEach.call(document.querySelectorAll(SEL), fitOne);
  }
  var t = 0;
  function later(){ clearTimeout(t); t = setTimeout(fit, 120); }
  fit();
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", fit);
  window.addEventListener("load", function(){ fit(); setTimeout(fit, 600); });
  window.addEventListener("resize", later, { passive:true });
  window.addEventListener("pageshow", fit);
  window.NEWO_LOGO = { fit: fit, ratio: ratio };
})();
