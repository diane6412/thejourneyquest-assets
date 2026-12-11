(function () {
  if (window.location.pathname.indexOf("/dashboard/") !== -1) return;

  function runEnhancements() {
    if (window.location.pathname.indexOf("/dashboard/") !== -1) return;

    // 0. Normalize any cached Home staging href to root /
    document.querySelectorAll('a[href="/-6b1b467ea1099"]').forEach(function (a) {
      a.setAttribute("href", "/");
    });

    // 1. Highlight active navigation link
    var path = window.location.pathname.replace(/\/+$/, "") || "/";
    var navLinks = document.querySelectorAll("#menu-53f79670 a");
    navLinks.forEach(function (a) {
      try {
        var u = new URL(a.href, window.location.origin);
        if (u.origin !== window.location.origin) return;
        var lp = u.pathname.replace(/\/+$/, "") || "/";
        var isHome = (path === "/" || path.indexOf("/-6b1b467ea1099") === 0) && (lp === "/" || lp.indexOf("/-6b1b467ea1099") === 0);
        if (isHome || (lp !== "/" && path === lp)) {
          a.classList.add("tjq-nav-active");
        }
      } catch (e) {}
    });

    // 2. Editorial italic accents matching mockup & brand voice
    function italicize(id, phrase) {
      var el = document.getElementById(id);
      if (!el || el.innerHTML.indexOf("<em") !== -1) return;
      el.innerHTML = el.innerHTML.replace(phrase, '<em style="font-style:italic;font-weight:400;">' + phrase + '</em>');
    }
    italicize("text-dd8d42ac", "possibility");
    italicize("text-e3a7c8b8", "emerging possibilities");
    italicize("text-4fd54e86", "On Being and Becoming");
    italicize("text-90c301a0", "On Being and Becoming");
    italicize("headline-e401f92c", "On Being and Becoming");
    italicize("headline-9699f993", "emerging possibilities");

    // 3. Wire clean links for Substack and essays on Home + Footer
    function linkWrap(id, href, newTab) {
      var el = document.getElementById(id);
      if (!el || el.querySelector("a")) return;
      var p = el.querySelector("p") || el;
      var txt = p.textContent.trim();
      p.innerHTML = '<a href="' + href + '"' + (newTab ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + txt + '</a>';
    }
    linkWrap("text-c314ab18", "https://substack.com", true);
    linkWrap("text-2ce102d6", "https://substack.com", true);
    ["text-c44a4f7d", "text-309f6f15", "text-3eec2ec6"].forEach(function (id) {
      linkWrap(id, "https://substack.com", true);
    });

    // 4. Separate essay date/read-time metadata onto its own clean uppercase line
    ["text-bf5cdfce", "text-5413cb50", "text-5580364c"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.querySelector(".tjq-meta")) return;
      var p = el.querySelector("p") || el;
      var txt = p.textContent;
      var m = txt.match(/(\d{1,2}\s+[A-Z]{3}\s+\d{4}\s*[•·]\s*\d+\s+MIN\s+READ)\s*$/);
      if (m) {
        var body = txt.slice(0, m.index).trim();
        p.innerHTML = body + '<span class="tjq-meta">' + m[1] + '</span>';
      }
    });

    // 5. Promote uppercase category kickers ("FREE — ..." / "PAID — ...") on native cards into refined gold kickers
    function promoteKicker(el) {
      if (!el || el.querySelector(".tjq-kicker")) return;
      var p = el.querySelector("p") || el;
      var txt = p.textContent;
      var sep = " — ";
      var idx = txt.indexOf(sep);
      if (idx > 0 && idx < 48) {
        var prefix = txt.slice(0, idx).trim();
        if (prefix === prefix.toUpperCase()) {
          var cls = prefix.indexOf("PAID") === 0 ? "tjq-kicker tjq-kicker--paid" : "tjq-kicker";
          p.innerHTML = '<span class="' + cls + '">' + prefix + '</span>' + txt.slice(idx + sep.length).trim();
        }
      }
    }
    ["text-354cf216", "text-f6d2a7e1"].forEach(function (id) {
      promoteKicker(document.getElementById(id));
    });
    document.querySelectorAll('#row-c1ac4465 div[id^="text-"], #section-4052091e div[id^="text-"], #section-e1aec9a9 div[id^="text-"]').forEach(promoteKicker);
    var hero = document.getElementById("section-bfb05ca6");
    if (hero && hero.parentElement && hero.parentElement.nextElementSibling) {
      var nextSec = hero.parentElement.nextElementSibling.querySelector("section");
      if (nextSec && nextSec.id !== "section-3b390cd5") {
        nextSec.querySelectorAll('div[id^="text-"]').forEach(promoteKicker);
      }
    }
    var learnHero = document.getElementById("section-12215af9");
    if (learnHero && learnHero.parentElement && learnHero.parentElement.nextElementSibling) {
      var nextLearn = learnHero.parentElement.nextElementSibling.querySelector("section");
      if (nextLearn && nextLearn.id !== "section-2b3e5999") {
        nextLearn.querySelectorAll('div[id^="text-"]').forEach(promoteKicker);
      }
    }

    // 6. Auto-link diane@dianegatto.com on Contact, Privacy, and Terms pages
    ["text-375ef7b9", "text-37d423b2", "text-dc595cec", "text-4496becc", "text-8a02aac6", "text-f3892b4e"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.querySelector('a[href^="mailto:"]')) return;
      el.innerHTML = el.innerHTML.replace(
        /diane@dianegatto\.com/g,
        '<a class="tjq-inline-link" href="mailto:diane@dianegatto.com">diane@dianegatto.com</a>'
      );
    });

    // 7. Shared footer utility links (always point to clean live URLs /contact, /privacy, /terms)
    var util = document.getElementById("text-39b94157");
    if (util && !util.querySelector("a")) {
      var p = util.querySelector("p") || util;
      var isStaging = path.indexOf("/-6b1b467ea1099") === 0 || path === "/privacy-policy" || path === "/terms-and-conditions";
      var privHref = isStaging ? "/privacy-policy" : "/privacy";
      var termsHref = isStaging ? "/terms-and-conditions" : "/terms";
      p.innerHTML = '<a href="/contact">Contact</a> &nbsp;·&nbsp; <a href="' + privHref + '">Privacy Policy</a> &nbsp;·&nbsp; <a href="' + termsHref + '">Terms &amp; Conditions</a>';
    }
  }

  function schedule() {
    // Run after Next.js/React hydration completes so zero #418/#423 mismatches ever occur
    setTimeout(runEnhancements, 120);
    setTimeout(runEnhancements, 600);
  }

  if (document.readyState === "complete") {
    schedule();
  } else {
    window.addEventListener("load", schedule);
  }
})();
