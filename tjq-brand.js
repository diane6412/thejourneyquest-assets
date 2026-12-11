(function () {
  if (window.location.pathname.indexOf("/dashboard/") !== -1) return;

  // =========================================================================
  // CONFIGURABLE TOOL LINKS (update dailyTarot once Facebook page is live)
  // =========================================================================
  var ASSET_BASE = "https://cdn.jsdelivr.net/gh/diane6412/thejourneyquest-assets@v5/img/";
  var TOOL_URLS = {
    dailyTarot: "", // Paste Facebook page URL here when ready (e.g. "https://www.facebook.com/yourpage")
    lunarOracle: "https://lunar.thejourneyquest.com",
    coreNumbers: "https://codex.thejourneyquest.com",
    oracleSpeaks: "https://oracle.thejourneyquest.com"
  };

  // Every description is strictly 24 words (Australian English) for identical card height
  var TOOLS = {
    dailyTarot: {
      badge: "Free",
      badgeType: "free",
      kicker: "Daily Tarot · Facebook",
      title: "Daily Card Draw",
      image: ASSET_BASE + "card-read-journal.jpg",
      alt: "Open linen journal and pen for daily tarot reflection",
      desc: "Follow our daily tarot card reflection on Facebook for one calm symbolic prompt each morning to pause, notice key patterns, and guide your day.",
      cta: "Visit Daily Tarot \u2192",
      href: TOOL_URLS.dailyTarot,
      btnClass: TOOL_URLS.dailyTarot ? "tjq-tool-btn--primary" : "tjq-tool-btn--soon"
    },
    lunarOracle: {
      badge: "Free",
      badgeType: "free",
      kicker: "Lunar Astrology",
      title: "Lunar Birth Oracle",
      image: ASSET_BASE + "article-inbetween.jpg",
      alt: "Luminous full moon rising behind botanical branches at twilight",
      desc: "Enter your birth date and place to discover your natal Moon phase, zodiac sign, and a calm reflective summary of your instinctive emotional rhythm.",
      cta: "Open Lunar Oracle \u2192",
      href: TOOL_URLS.lunarOracle,
      btnClass: "tjq-tool-btn--primary"
    },
    coreNumbers: {
      badge: "Free",
      badgeType: "free",
      kicker: "Pythagorean Numerology",
      title: "Core Numbers",
      image: ASSET_BASE + "card-numerology-codex.jpg",
      alt: "Antique brass geometric compass resting beside gold Pythagorean sacred geometry on dark slate",
      desc: "Enter your birth date and full name to reveal your Life Path, Expression, and Soul Urge numbers with a calm, cohesive personal numerology overview.",
      cta: "Open Core Numbers \u2192",
      href: TOOL_URLS.coreNumbers,
      btnClass: "tjq-tool-btn--primary"
    },
    oracleSpeaks: {
      badge: "Paid",
      badgeType: "paid",
      kicker: "Full Symbolic Suite",
      title: "The Oracle Speaks",
      image: ASSET_BASE + "card-learn-chart.jpg",
      alt: "Antique gold celestial zodiac wheel and planetary astrolabe on midnight navy",
      desc: "Explore our full planetary and numerology app with natal transits, karmic lessons, yearly cycles, and rich guided readings all in one calm member space.",
      cta: "Explore The Oracle \u2192",
      href: TOOL_URLS.oracleSpeaks,
      btnClass: "tjq-tool-btn--paid",
      isPaid: true
    }
  };

  function buildToolCardHtml(tool) {
    var hasHref = Boolean(tool.href && tool.href.trim());
    var ctaHtml = hasHref
      ? '<a class="tjq-tool-btn ' + tool.btnClass + '" href="' + tool.href + '" target="_blank" rel="noopener noreferrer">' + tool.cta + '</a>'
      : '<button type="button" class="tjq-tool-btn ' + tool.btnClass + '" data-tjq-soon="1">' + tool.cta + '</button>';

    return (
      '<article class="tjq-tool-card' + (tool.isPaid ? ' tjq-tool-card--paid' : '') + '">' +
        '<div class="tjq-tool-media">' +
          '<img src="' + tool.image + '" alt="' + tool.alt + '" loading="lazy" />' +
          '<span class="tjq-tool-badge tjq-tool-badge--' + tool.badgeType + '">' + tool.badge + '</span>' +
        '</div>' +
        '<div class="tjq-tool-body">' +
          '<span class="tjq-tool-kicker">' + tool.kicker + '</span>' +
          '<h3 class="tjq-tool-title">' + tool.title + '</h3>' +
          '<p class="tjq-tool-desc">' + tool.desc + '</p>' +
          '<div class="tjq-tool-cta-wrap">' + ctaHtml + '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function wireSoonButtons(root) {
    if (!root) return;
    root.querySelectorAll('button[data-tjq-soon="1"]').forEach(function (btn) {
      if (btn.getAttribute("data-tjq-wired") === "1") return;
      btn.setAttribute("data-tjq-wired", "1");
      btn.addEventListener("click", function () {
        var wrap = btn.parentElement;
        if (!wrap || wrap.querySelector(".tjq-tool-note")) return;
        var note = document.createElement("span");
        note.className = "tjq-tool-note";
        note.textContent = "Facebook page link coming soon.";
        wrap.appendChild(note);
      });
    });
  }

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

    // 5. Promote uppercase category kickers on Learn & Explore into refined gold kickers
    ["text-8d5a53bb", "text-bdc58fef", "text-3bf9e4b3", "text-354cf216", "text-f6d2a7e1"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.querySelector(".tjq-kicker")) return;
      var p = el.querySelector("p") || el;
      var txt = p.textContent;
      var sep = " — ";
      var idx = txt.indexOf(sep);
      if (idx > 0 && idx < 48) {
        var prefix = txt.slice(0, idx).trim();
        if (prefix === prefix.toUpperCase()) {
          p.innerHTML = '<span class="tjq-kicker">' + prefix + '</span>' + txt.slice(idx + sep.length).trim();
        }
      }
    });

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

    // 8. HOME PAGE: Insert Free Tools Lead-Magnet section directly beneath the Hero
    var homeHero = document.getElementById("section-bfb05ca6");
    if (homeHero && !document.getElementById("tjq-home-free-tools")) {
      var section = document.createElement("section");
      section.id = "tjq-home-free-tools";
      section.setAttribute("aria-label", "Free Symbolic Tools");
      section.innerHTML =
        '<div class="tjq-ft-inner">' +
          '<div class="tjq-ft-header">' +
            '<div>' +
              '<span class="tjq-ft-eyebrow">Free Symbolic Tools</span>' +
              '<h2 class="tjq-ft-heading">Begin with a free <em>personal glimpse</em></h2>' +
            '</div>' +
            '<p class="tjq-ft-sub">Try two complimentary reflective calculators built from our symbolic toolkit \u2014 no account or sign-up required.</p>' +
          '</div>' +
          '<div class="tjq-ft-grid">' +
            buildToolCardHtml(TOOLS.lunarOracle) +
            buildToolCardHtml(TOOLS.coreNumbers) +
          '</div>' +
        '</div>';
      homeHero.insertAdjacentElement("afterend", section);
    }

    // 9. LEARN & EXPLORE (/learn): Upgrade Available Tools into 4 equal-height cards with CTAs
    var toolsRow = document.getElementById("row-c1ac4465");
    if (toolsRow && toolsRow.getAttribute("data-tjq-tools-v5") !== "1") {
      toolsRow.setAttribute("data-tjq-tools-v5", "1");
      toolsRow.classList.add("tjq-tools-grid-4");
      toolsRow.innerHTML =
        buildToolCardHtml(TOOLS.dailyTarot) +
        buildToolCardHtml(TOOLS.lunarOracle) +
        buildToolCardHtml(TOOLS.coreNumbers) +
        buildToolCardHtml(TOOLS.oracleSpeaks);
      wireSoonButtons(toolsRow);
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
