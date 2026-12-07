// Dawn Alliance: site behaviour.
// No dependencies; everything degrades to a readable static page.

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Masthead ---------------------------------------------------------- */
  var masthead = document.querySelector("[data-masthead]");
  if (masthead) {
    var onScroll = function () {
      masthead.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Mobile menu ------------------------------------------------------- */
  var menuBtn = document.querySelector("[data-menu]");
  var menuPanel = document.querySelector("[data-mobile-menu]");
  if (menuBtn && menuPanel) {
    var setMenu = function (open) {
      menuBtn.setAttribute("aria-expanded", String(open));
      menuPanel.hidden = !open;
      document.documentElement.classList.toggle("menu-open", open);
    };
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    menuPanel.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1152) setMenu(false);
    });
  }

  /* Counters ---------------------------------------------------------- */
  var format = function (value, decimals) {
    return decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString("en-US");
  };

  var runCounter = function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (!isFinite(target)) return;
    if (reduced) {
      el.textContent = format(target, decimals);
      return;
    }
    var start = null;
    var duration = 1500;
    var tick = function (now) {
      if (start === null) start = now;
      var t = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = format(target * eased, decimals);
      if (t < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };

  var counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
    } else {
      var counterObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach(function (el) { counterObserver.observe(el); });
    }
  }

  /* Reveal ------------------------------------------------------------ */
  var revealGroups = [
    ".section__head",
    ".rail__item",
    ".figure",
    ".works__grid",
    ".panel",
    ".pledge",
    ".item",
    ".value",
    ".story__copy",
    ".leader__figure",
    ".leader__copy",
    ".region__panel",
    ".map__frame",
    ".secretariat li",
    ".statline",
    ".timeline__item",
    ".person",
    ".wing",
    ".post",
    ".feature",
    ".event",
    ".chapter",
    ".bureau",
    ".ally",
    ".bloc",
    ".tier",
    ".step--mid",
    ".rule",
    ".about__intro",
    ".profile",
    ".split",
    ".download",
    ".calendar-bar",
    ".form",
    ".channel",
    ".mcard"
  ];
  // Anything the page marks with data-reveal is observed, and so is every
  // group above. If anything goes wrong, everything is revealed at once.
  var revealAll = function () {
    document.querySelectorAll("[data-reveal]").forEach(function (el) { el.classList.add("is-in"); });
  };
  try {
    var revealTargets = Array.prototype.slice.call(
      document.querySelectorAll(revealGroups.concat(["[data-reveal]"]).join(","))
    );
    var pending = revealTargets.filter(function (el) { return !el.classList.contains("is-in"); });
    if (pending.length && "IntersectionObserver" in window) {
      if (reduced) {
        revealAll();
      } else {
        var revealObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-in");
              revealObserver.unobserve(entry.target);
            });
          },
          { rootMargin: "0px 0px -4% 0px", threshold: 0 }
        );
        pending.forEach(function (el, i) {
          el.setAttribute("data-reveal", "");
          el.style.transitionDelay = Math.min((i % 4) * 60, 180) + "ms";
          revealObserver.observe(el);
        });
      }
    } else {
      revealAll();
    }
  } catch (err) {
    revealAll();
  }

  /* Every link and fetch on the site is resolved from the page depth. */
  var SITE_ROOT = (function () {
    var css = document.querySelector('link[rel="stylesheet"]');
    var href = css ? css.getAttribute("href") : "";
    return href.replace(/css\/main\.css$/, "");
  })();

  /* Published answers: every line is a fact printed elsewhere on this site. */
  var ANSWERS = [
    { keys: ["water", "piped", "villages", "tap"], text: "612 villages are on piped water, up from 94 in 2021, with 128 of them in Kélimane and 26 in the Îles. 1.9 million people now live within 500 metres of a standpipe.", href: "#record", label: "See the record" },
    { keys: ["power", "electricity", "energy", "mwh", "solar", "blackout", "blackouts"], text: "Installed capacity is 1,020 MW, up from 480 MW; 340 MW of it is solar, including the Ndamba solar field. Blackouts are down 78 per cent since 2021.", href: "manifesto/#energy-water", label: "Read the energy chapter" },
    { keys: ["road", "roads", "highway", "paved"], text: "2,310 km of paved road in 2021, 4,150 km in 2026, the ministry’s figure, not ours. The Kélimane-Ndamba highway cut the journey from 9 hours to 3 hours 20.", href: "manifesto/#infrastructure", label: "Read the infrastructure chapter" },
    { keys: ["clinics", "clinic", "health", "hospital", "mortality"], text: "96 clinics have opened since 2022. Under-five mortality is down 31 per cent and 214,000 mothers are seen by a trained midwife each year.", href: "manifesto/#health", label: "Read the health chapter" },
    { keys: ["jobs", "unemployment", "work", "employment"], text: "118,000 formal jobs have been recorded since 2022. Youth unemployment fell from 38 to 26 per cent, and growth stands at 6.1 per cent.", href: "manifesto/#economy", label: "Read the economy chapter" },
    { keys: ["promises", "commitments", "manifesto", "delivered", "abandoned"], text: "214 commitments were made. 187 are delivered, 27 are in progress, and none has been abandoned; every missed deadline is published with the name of the ministry that missed it.", href: "manifesto/", label: "Read the manifesto" },
    { keys: ["join", "membership", "member", "fee", "subscribe"], text: "Membership costs 2,000 sana a year. There are 28,400 members, and no one is turned away for the fee: branch treasurers record waivers without a name.", href: "#join", label: "Join the Alliance" },
    { keys: ["branch", "branches", "bureau", "bureaus", "office", "offices", "find"], text: "There are 214 branches and 19 bureaus across the seven regions. Every branch meets on the first Saturday of the month at ten.", href: "engage/", label: "Find your bureau" },
    { keys: ["congress", "event", "events", "meeting", "calendar"], text: "The third party congress is on 12 December 2026 at the Kélimane convention centre. The next nine events are on the events page, and can be added to a calendar.", href: "events/", label: "See the calendar" },
    { keys: ["play due", "founded", "history", "started", "start"], text: "The Dawn Alliance was founded in March 2016 by fourteen organisations, and has been in government since 17 January 2022.", href: "about/", label: "Read our story" },
    { keys: ["ledger", "contract", "contracts", "budget", "spend", "spent"], text: "Every contract above 50 million sana is published within thirty days. The audit of November 2026 is in the newsroom, with the contract numbers attached.", href: "news/2026-audit-published/", label: "Read the audit" },
    { keys: ["assembly", "mp", "member of parliament", "seats", "parliament"], text: "The Alliance holds 61 of the 91 seats in the National Assembly. With three allied groups, Coastal Union, Rural Accord and the Independent Group of Seven, the government bloc holds 77 seats, a majority of 31 and four short of the two-thirds an amendment needs.", href: "assembly/", label: "See the Assembly" },
    { keys: ["election", "vote", "voting", "2027"], text: "The next general election is on 14 February 2027. This site is a design demonstration; it registers nobody and asks nobody for a vote.", href: "contact/", label: "Contact the party" },
    { keys: ["app", "card", "phone", "member app"], text: "The member app carries your card, your branch minutes and the record, and works offline. Every member also receives a printed card at the branch.", href: "app/", label: "Open the member app" }
  ];

  /* Utility ----------------------------------------------------------- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var feedback = function (el, message) {
    if (!el) return;
    var original = el.getAttribute("data-label") || el.textContent;
    el.setAttribute("data-label", original);
    el.textContent = message;
    window.setTimeout(function () { el.textContent = original; }, 2600);
  };

  var copyText = function (text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return false; });
    }
    return Promise.resolve(false);
  };

  document.addEventListener("click", function (event) {
    var copyBtn = event.target.closest("[data-copy]");
    if (!copyBtn) return;
    var text = copyBtn.getAttribute("data-copy");
    if (!text) return;
    copyText(text).then(function (ok) {
      feedback(copyBtn, ok ? "Copied" : "Select and copy");
    });
  });

  document.querySelectorAll("[data-copy-link]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyText(window.location.href).then(function (ok) {
        feedback(btn, ok ? "Link copied" : "Copy the address bar");
      });
    });
  });

  document.querySelectorAll("[data-print]").forEach(function (btn) {
    btn.addEventListener("click", function () { window.print(); });
  });

  /* Nav menus --------------------------------------------------------- */
  // On a pointer device the panel opens on hover and stays open until the
  // pointer leaves it, or until the button is clicked, which pins it open so
  // that nobody loses the menu on the way to a link.
  var hoverable = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var toggles = document.querySelectorAll("[data-nav-toggle]");
  var closeMenus = function (except) {
    toggles.forEach(function (btn) {
      if (btn === except) return;
      btn.setAttribute("aria-expanded", "false");
      var p = document.getElementById(btn.getAttribute("aria-controls"));
      if (p) p.hidden = true;
    });
  };
  toggles.forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    var open = function (state) {
      btn.setAttribute("aria-expanded", String(state));
      panel.hidden = !state;
    };
    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      var next = btn.getAttribute("aria-expanded") !== "true";
      closeMenus(btn);
      open(next);
    });
    btn.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowDown") return;
      event.preventDefault();
      closeMenus(btn);
      open(true);
      var first = panel.querySelector("a");
      if (first) first.focus();
    });
    // A link in the panel is always clickable, whatever the pointer did.
    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) open(false);
    });
    panel.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      open(false);
      btn.focus();
    });
    if (!hoverable) return;
    var hovered = false;
    btn.addEventListener("mouseenter", function () {
      hovered = true;
      closeMenus(btn);
      open(true);
    });
    var host = btn.closest(".nav__item");
    // The panel hangs a little below its list item, so the pointer leaves the
    // item on its way down to the links. Close only if, a moment later, it is
    // not over the item and not over the panel, which is the path to a link.
    var stepOut = function () {
      window.setTimeout(function () {
        hovered = false;
        if (host && host.matches(":hover")) return;
        if (panel.matches(":hover")) return;
        open(false);
      }, 90);
    };
    if (host) host.addEventListener("mouseleave", stepOut);
    panel.addEventListener("mouseleave", stepOut);
  });
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav__item--menu")) closeMenus(null);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenus(null);
  });

  /* Search ------------------------------------------------------------ */
  var dialogEl = document.querySelector("[data-search-dialog]");
  var searchInput = document.querySelector("[data-search-input]");
  var searchResults = document.querySelector("[data-search-results]");
  var index = null;
  var loadIndex = function () {
    if (index) return Promise.resolve(index);
    return fetch(SITE_ROOT + "search.json")
      .then(function (res) { return res.ok ? res.json() : []; })
      .then(function (data) { index = data; return index; })
      .catch(function () { index = []; return index; });
  };
  var renderResults = function (query) {
    if (!searchResults) return;
    var q = query.trim().toLowerCase();
    if (q.length < 2) {
      searchResults.innerHTML = '<p class="search__hint">Two letters is enough. Results come from every page of this site.</p>';
      return;
    }
    var words = q.split(/\s+/).filter(Boolean);
    var hits = (index || [])
      .map(function (page) {
        var hay = (page.title + " " + page.text).toLowerCase();
        var score = 0;
        words.forEach(function (w) {
          if (page.title.toLowerCase().indexOf(w) > -1) score += 6;
          if (hay.indexOf(w) > -1) score += 1;
        });
        return { page: page, score: score };
      })
      .filter(function (hit) { return hit.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 8);
    if (!hits.length) {
      searchResults.innerHTML = '<p class="search__hint">Nothing on this site matches that. Try a region, a number, or “water”.</p>';
      return;
    }
    searchResults.innerHTML = hits.map(function (hit) {
      var page = hit.page;
      var body = page.text;
      var at = body.toLowerCase().indexOf(words[0]);
      var from = Math.max(0, at - 70);
      var snippet = (from > 0 ? "…" : "") + body.slice(from, from + 170).trim() + "…";
      return '<a class="search__result" href="' + SITE_ROOT + page.path + '">' +
        '<span class="search__kind">' + page.kind + "</span>" +
        '<span class="search__title">' + page.title + "</span>" +
        '<span class="search__snippet">' + snippet + "</span></a>";
    }).join("");
  };
  var openSearch = function () {
    if (!dialogEl || typeof dialogEl.showModal !== "function") return;
    dialogEl.showModal();
    if (searchInput) { searchInput.value = ""; searchInput.focus(); }
    loadIndex().then(function () { renderResults(""); });
  };
  document.querySelectorAll("[data-search-open]").forEach(function (btn) {
    btn.addEventListener("click", function () { openSearch(); });
  });
  var searchClose = document.querySelector("[data-search-close]");
  if (searchClose) searchClose.addEventListener("click", function () { if (dialogEl) dialogEl.close(); });
  if (searchInput) {
    var debounce = null;
    searchInput.addEventListener("input", function () {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(function () { renderResults(searchInput.value); }, 110);
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key !== "/" ) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
    if (dialogEl && dialogEl.open) return;
    event.preventDefault();
    openSearch();
  });

  /* Ask the record ---------------------------------------------------- */
  var ask = document.querySelector("[data-ask]");
  var askOpen = document.querySelector("[data-ask-open]");
  var askForm = document.querySelector("[data-ask-form]");
  var askLog = document.querySelector("[data-ask-log]");
  var askInput = document.querySelector("[data-ask-input]");

  var setAsk = function (open) {
    if (!ask) return;
    ask.hidden = !open;
    if (askOpen) {
      askOpen.setAttribute("aria-expanded", String(open));
      askOpen.hidden = open;
    }
    document.documentElement.classList.toggle("ask-open", open);
    if (open && askInput) { askInput.value = ""; askInput.focus(); }
  };
  if (askOpen) askOpen.addEventListener("click", function () { setAsk(true); });
  var askClose = document.querySelector("[data-ask-close]");
  if (askClose) askClose.addEventListener("click", function () { setAsk(false); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && ask && !ask.hidden) { setAsk(false); if (askOpen) askOpen.focus(); }
  });

  var matchAnswer = function (question) {
    var q = question.toLowerCase();
    var best = null;
    ANSWERS.forEach(function (item) {
      var score = 0;
      item.keys.forEach(function (key) {
        var parts = key.toLowerCase().split(" ");
        var hits = parts.filter(function (p) { return q.indexOf(p) > -1; }).length;
        if (hits === parts.length) score += parts.length * 3;
        else if (hits) score += hits;
      });
      if (score > 0 && (!best || score > best.score)) best = { item: item, score: score };
    });
    return best && best.score >= 3 ? best.item : null;
  };

  var addAsk = function (who, html) {
    if (!askLog) return;
    var el = document.createElement("div");
    el.className = "ask__msg ask__msg--" + who;
    el.innerHTML = html;
    askLog.appendChild(el);
    askLog.scrollTop = askLog.scrollHeight;
  };

  if (askForm) {
    askForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var question = askInput ? askInput.value.trim() : "";
      if (!question) return;
      addAsk("q", question.replace(/[<>&]/g, ""));
      var answer = matchAnswer(question);
      if (answer) {
        addAsk("a", answer.text + ' <a href="' + SITE_ROOT + answer.href + '">' + answer.label + "</a>");
      } else {
        addAsk(
          "a",
          "I can only answer from what this site publishes: the record by region, the manifesto, the Assembly, the calendar, the bureaus and the audit. " +
          'Try asking about water, clinics, roads, jobs, or a region. Everything else is at <a href="' + SITE_ROOT + 'news/">the newsroom</a>.'
        );
      }
      if (askInput) askInput.value = "";
    });
  }

  /* Assembly directory ------------------------------------------------ */
  var dir = document.querySelector("[data-dir]");
  if (dir) {
    var dirBody = dir.querySelector("[data-dir-body]");
    var dirSearch = dir.querySelector("[data-dir-search]");
    var dirCount = dir.querySelector("[data-dir-count]");
    var dirEmpty = dir.querySelector("[data-dir-empty]");
    var dirChips = dir.querySelectorAll("[data-dir-region]");
    var rows = dirBody ? Array.prototype.slice.call(dirBody.querySelectorAll("tr")) : [];
    var region = "all";

    var applyDir = function () {
      var q = dirSearch ? dirSearch.value.trim().toLowerCase() : "";
      var shown = 0;
      rows.forEach(function (row) {
        var text = row.textContent.toLowerCase();
        var okRegion = region === "all" || row.getAttribute("data-region") === region;
        var okText = !q || text.indexOf(q) > -1;
        var show = okRegion && okText;
        row.hidden = !show;
        if (show) shown += 1;
      });
      if (dirCount) dirCount.textContent = shown + (shown === 1 ? " member" : " members");
      if (dirEmpty) dirEmpty.hidden = shown !== 0;
    };

    if (dirSearch) {
      dirSearch.addEventListener("input", applyDir);
      var rowsAll = rows.length;
      dirSearch.addEventListener("keydown", function (event) {
        if (event.key === "Escape") { dirSearch.value = ""; applyDir(); }
      });
      if (dirCount && !rowsAll) dirCount.textContent = "0 members";
    }
    dirChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        region = chip.getAttribute("data-dir-region");
        dirChips.forEach(function (other) { other.classList.toggle("is-on", other === chip); });
        applyDir();
      });
    });
    applyDir();
  }

  /* Newsroom filters -------------------------------------------------- */
  var postChips = document.querySelectorAll("[data-post-filter]");
  if (postChips.length) {
    var posts = document.querySelectorAll("[data-posts] [data-kind]");
    var postsEmpty = document.querySelector("[data-posts-empty]");
    postChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var want = chip.getAttribute("data-post-filter");
        postChips.forEach(function (other) { other.classList.toggle("is-on", other === chip); });
        var shown = 0;
        posts.forEach(function (post) {
          var show = want === "all" || post.getAttribute("data-kind") === want;
          post.hidden = !show;
          if (show) shown += 1;
        });
        if (postsEmpty) postsEmpty.hidden = shown !== 0;
      });
    });
  }

  /* Bureau finder ----------------------------------------------------- */
  // One control drives both halves: the list and the nineteen pins on the map.
  var finder = document.querySelector("[data-finder]");
  if (finder) {
    var finderSelect = finder.querySelector("[data-finder-select]");
    var finderList = finder.querySelector("[data-finder-list]");
    var finderCount = finder.querySelector("[data-finder-count]");
    var finderEmpty = finder.querySelector("[data-finder-empty]");
    var finderNear = finder.querySelector("[data-finder-near]");
    var bureaus = finderList ? Array.prototype.slice.call(finderList.querySelectorAll("[data-bureau]")) : [];
    var pins = finder ? Array.prototype.slice.call(finder.querySelectorAll("[data-pin]")) : [];

    var setActive = function (index) {
      pins.forEach(function (pin) {
        pin.classList.toggle("is-active", pin.getAttribute("data-pin") === String(index));
      });
    };

    var applyFinder = function () {
      var want = finderSelect ? finderSelect.value : "all";
      var shown = 0;
      bureaus.forEach(function (bureau) {
        var show = want === "all" || bureau.getAttribute("data-region") === want;
        bureau.hidden = !show;
        if (show) shown += 1;
      });

      // A pin in another region is dimmed, not removed: the country stays whole.
      pins.forEach(function (pin) {
        pin.classList.toggle("is-dim", want !== "all" && pin.getAttribute("data-region") !== want);
      });

      if (finderCount) finderCount.textContent = shown + (shown === 1 ? " bureau" : " bureaus");
      if (finderEmpty) finderEmpty.hidden = shown !== 0;
    };

    var on = function (el, type, fn) { if (el) el.addEventListener(type, fn); };

    // Filtering again drops the distances: they belong to one answer only.
    var clearDistances = function () {
      bureaus.forEach(function (bureau) {
        bureau.style.order = "";
        var slot = bureau.querySelector("[data-bureau-distance]");
        if (slot) slot.textContent = bureau.getAttribute("data-region");
      });
    };

    on(finderSelect, "change", function () { applyFinder(); setActive(null); clearDistances(); });

    // Pointing at a bureau names its pin, and the other way round.
    bureaus.forEach(function (bureau, index) {
      on(bureau, "mouseenter", function () { setActive(index); });
      on(bureau, "focusin", function () { setActive(index); });
      on(bureau, "mouseleave", function () { setActive(null); });
      on(bureau, "focusout", function () { setActive(null); });
    });

    pins.forEach(function (pin) {
      on(pin, "click", function () {
        var index = Number(pin.getAttribute("data-pin"));
        var bureau = bureaus[index];
        setActive(index);
        if (bureau) {
          bureau.hidden = false;
          bureau.scrollIntoView({ block: "center", behavior: "smooth" });
          var link = bureau.querySelector("a");
          if (link) link.focus({ preventScroll: true });
        }
      });
    });

    // The browser's location, only when the button is pressed. Distances are
    // straight lines: the site says so rather than pretending otherwise.
    on(finderNear, "click", function () {
      if (finderNear.disabled) return;
      finderNear.disabled = true;
      finderNear.textContent = "Locating";

      var reset = function (message) {
        finderNear.disabled = false;
        finderNear.textContent = "Find near me";
        if (finderEmpty) {
          finderEmpty.textContent = message;
          finderEmpty.hidden = false;
        }
      };

      if (!navigator.geolocation) return reset("This browser does not give a location. Choose a region instead.");

      var haversine = function (lat1, lng1, lat2, lng2) {
        var rad = Math.PI / 180;
        var dLat = (lat2 - lat1) * rad;
        var dLng = (lng2 - lng1) * rad;
        var a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
        return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      };

      navigator.geolocation.getCurrentPosition(
        function (pos) {
          var lat = pos.coords.latitude;
          var lng = pos.coords.longitude;
          var ordered = bureaus.map(function (bureau) {
            return {
              bureau: bureau,
              km: haversine(
                lat,
                lng,
                Number(bureau.getAttribute("data-lat")),
                Number(bureau.getAttribute("data-lng"))
              ),
            };
          });

          ordered.sort(function (a, b) { return a.km - b.km; });
          ordered.forEach(function (entry, order) {
            entry.bureau.style.order = order;
            entry.bureau.hidden = false;
            var slot = entry.bureau.querySelector("[data-bureau-distance]");
            if (slot) slot.textContent = Math.round(entry.km) + " km away";
          });

          if (finderSelect) finderSelect.value = "all";
          pins.forEach(function (pin) { pin.classList.remove("is-dim"); });
          if (finderCount) finderCount.textContent = bureaus.length + " bureaus, nearest first";
          if (finderEmpty) finderEmpty.hidden = true;

          finderNear.disabled = false;
          finderNear.textContent = "Find near me";
        },
        function () {
          reset("No location given. Choose a region instead.");
        },
        { timeout: 10000, maximumAge: 60000 }
      );
    });

    applyFinder();
  }

  /* Row links --------------------------------------------------------- */
  document.querySelectorAll("[data-rowlink]").forEach(function (row) {
    row.addEventListener("click", function (event) {
      if (event.target.closest("a")) return;
      var href = row.getAttribute("data-rowlink");
      if (href) window.location.href = href;
    });
  });

  /* Generic forms ------------------------------------------------------ */
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var isEmail = function (value) { return emailPattern.test(value); };

  document.querySelectorAll("[data-form]").forEach(function (formEl) {
    var note = formEl.querySelector("[data-form-note]");
    var submit = formEl.querySelector('button[type="submit"]');

    var setError = function (id, message) {
      var target = formEl.querySelector('[data-error-for="' + id + '"]');
      if (target) target.textContent = message || "";
      var input = id ? formEl.querySelector("#" + CSS.escape(id)) : null;
      if (input) {
        if (message) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      }
    };

    formEl.addEventListener("input", function (event) {
      var field = event.target.closest(".field, .check");
      if (field) {
        var error = field.querySelector(".field__error");
        if (error) error.textContent = "";
      }
      if (event.target.id) setError(event.target.id, "");
    });

    formEl.addEventListener("submit", function (event) {
      event.preventDefault();
      var problems = [];
      formEl.querySelectorAll("input, select, textarea").forEach(function (input) {
        if (input.name === "company") return;
        if (input.type === "checkbox") {
          if (input.required || input.name === "consent") {
            var id = input.id || input.name;
            if (!input.checked) {
              var msg = input.name === "consent"
                ? "Please agree before sending."
                : "Please tick this box.";
              setError(id, msg);
              problems.push(input);
            } else setError(id, "");
          }
          return;
        }
        if (!input.required) return;
        var value = input.value.trim();
        var message = "";
        if (!value) message = "This field is needed.";
        else if (input.type === "email" && !isEmail(value)) message = "That email address does not look complete.";
        else if (input.name === "phone" && value.replace(/[^\d]/g, "").length < 7) message = "A number we can reach you on, with the country code.";
        else if (input.name === "name" && value.length < 2) message = "Please give us a name to reply to.";
        setError(input.id || input.name, message);
        if (message) problems.push(input);
      });

      if (problems.length) {
        if (note) note.textContent = "";
        problems[0].focus();
        return;
      }
      if (note) {
        var field = formEl.querySelector('input[name="name"]');
        var who = field && field.value.trim() ? ", " + field.value.trim().split(" ")[0] : "";
        note.textContent = "Thank you" + who + ". " + (formEl.getAttribute("data-done") ||
          "In production this would reach the party office, and somebody would reply within a week. This demonstration site does not send or store anything.");
      }
      if (submit) {
        submit.textContent = "Sent";
        submit.disabled = true;
        window.setTimeout(function () { submit.disabled = false; }, 2600);
      }
    });
  });

  /* Membership card ---------------------------------------------------- */
  var member = document.querySelector("[data-member]");
  var renderCard = function (data) {
    var put = function (sel, value) {
      var el = document.querySelector(sel);
      if (el) el.textContent = value;
    };
    put("[data-mcard-name]", data.name);
    put("[data-mcard-branch]", data.branch);
    put("[data-mcard-number]", data.number);
    put("[data-mcard-since]", data.since);
    window.dispatchEvent(new CustomEvent("dawn:card", { detail: { number: data.number } }));
  };
  if (member) {
    var kept = null;
    try {
      kept = JSON.parse(localStorage.getItem("dawn.card") || "null");
    } catch (e) {}
    if (kept && kept.number) {
      renderCard(kept);
      var name0 = member.querySelector("#m-name");
      var number0 = member.querySelector("#m-number");
      var branch0 = member.querySelector("#m-branch");
      var keep0 = member.querySelector("[data-card-keep]");
      if (name0) name0.value = kept.name || "";
      if (number0) number0.value = kept.number || "";
      if (branch0) branch0.value = kept.branch || "";
      if (keep0) keep0.checked = true;
      var note0 = member.querySelector("[data-form-note]");
      if (note0) note0.textContent = "Kept on this device from your last visit. Nothing left it.";
    }
    var card = document.querySelector("[data-mcard]");
    member.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = member.querySelector("#m-name");
      var number = member.querySelector("#m-number");
      var branch = member.querySelector("#m-branch");
      var note = member.querySelector("[data-form-note]");
      var ok = true;
      [name, number, branch].forEach(function (input) {
        var good = input && input.value.trim().length > 1;
        var error = member.querySelector('[data-error-for="' + (input ? input.id : "") + '"]');
        if (error) error.textContent = good ? "" : "Needed to draw the card.";
        if (!good) ok = false;
      });
      if (!ok) {
        if (name) name.focus();
        return;
      }
      var digits = number.value.replace(/[^A-Za-z0-9-]/g, "");
      var since = (digits.match(/(19|20)\d{2}/) || ["2016"])[0];
      var draw = function (sel, value) {
        var el = document.querySelector(sel);
        if (el) el.textContent = value;
      };
      draw("[data-mcard-name]", name.value.trim());
      draw("[data-mcard-branch]", branch.value.trim());
      draw("[data-mcard-number]", digits);
      draw("[data-mcard-since]", since);
      window.dispatchEvent(new CustomEvent("dawn:card", { detail: { number: digits } }));
      var keep = member.querySelector("[data-card-keep]");
      if (keep && keep.checked) {
        try {
          localStorage.setItem("dawn.card", JSON.stringify({ name: name.value.trim(), branch: branch.value.trim(), number: digits, since: since }));
        } catch (e) {}
      } else {
        try {
          localStorage.removeItem("dawn.card");
        } catch (e) {}
      }
      if (card) {
        card.style.transition = "none";
        card.style.transform = "scale(0.985)";
        window.setTimeout(function () { card.style.transition = "transform 0.45s ease"; card.style.transform = "scale(1)"; }, 40);
      }
      if (note) note.textContent = "Card redrawn " + new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + ". Nothing was sent anywhere.";
    });
  }

  /* Region explorer --------------------------------------------------- */
  var REGIONS = {
    haut: {
      name: "Haut-Solanga",
      note: "The highlands: three new clinics, a road over the Fouta pass, and 104 villages now on piped water. Population 1.12 million.",
      projects: 76,
      road: "262 km",
      water: 104,
      share: 14,
      works: ["Plateau road, 38 km", "Clinics at Bélé and Soum", "Fouta pass retaining works"]
    },
    fouta: {
      name: "Fouta",
      note: "The Fouta hydro station, ridge-line schools, and 71 projects across the northern valleys. Population 0.78 million.",
      projects: 71,
      road: "248 km",
      water: 88,
      share: 13,
      works: ["Fouta hydro station, 46 MW", "Ridge-line schools, 9 sites", "Waly irrigation scheme"]
    },
    kelimane: {
      name: "Kélimane",
      note: "The capital region: the riverfront works, the Kélimane North water plant and the port road. Population 2.06 million.",
      projects: 112,
      road: "310 km",
      water: 128,
      share: 21,
      works: ["Kélimane North water plant", "Riverfront works, phases 1-3", "Port road, 42 km"]
    },
    ndamba: {
      name: "Ndamba",
      note: "The Ndamba solar field and the highway that now carries the country’s freight in three hours twenty. Population 1.24 million.",
      projects: 98,
      road: "296 km",
      water: 96,
      share: 18,
      works: ["Ndamba solar field, 140 MW", "Kélimane to Ndamba highway", "Ndamba logistics park"]
    },
    bas: {
      name: "Bas-Solanga",
      note: "The rice valleys, the new port road, and 116 villages brought onto piped water. Population 0.86 million.",
      projects: 84,
      road: "288 km",
      water: 116,
      share: 15,
      works: ["Port road, southern spur", "Rice valley irrigation", "116 village water points"]
    },
    moriba: {
      name: "Moriba",
      note: "Agro-processing plants, the eastern corridor, and 64 projects across the south-east. Population 0.31 million.",
      projects: 64,
      road: "246 km",
      water: 54,
      share: 12,
      works: ["Moriba agro-processing park", "Eastern corridor, 64 km", "Moriba technical college"]
    },
    iles: {
      name: "Îles de la Solanga",
      note: "Ferries, solar micro-grids and three island clinics. Same investment per head as the capital. Population 0.05 million.",
      projects: 38,
      road: "190 km",
      water: 26,
      share: 7,
      works: ["Inter-island ferry service", "Solar micro-grids, 11 islands", "Three island clinics"]
    },
  };

  var ORDER = ["haut", "fouta", "kelimane", "ndamba", "bas", "moriba", "iles"];
  var DEFAULT_REGION = "kelimane";

  var panel = {
    works: document.querySelector("[data-region-works]"),
    count: document.querySelector("[data-region-count]"),
    name: document.querySelector("[data-region-name]"),
    note: document.querySelector("[data-region-note]"),
    projects: document.querySelector("[data-region-projects]"),
    road: document.querySelector("[data-region-road]"),
    water: document.querySelector("[data-region-water]"),
    bar: document.querySelector("[data-region-bar]")
  };

  var mapGroups = document.querySelectorAll(".map__region");
  var regionButtons = document.querySelectorAll("[data-region-btn]");

  function selectRegion(id, focusButton) {
    var region = REGIONS[id];
    if (!region) return;
    if (panel.name) panel.name.textContent = region.name;
    if (panel.note) panel.note.textContent = region.note;
    if (panel.projects) panel.projects.textContent = String(region.projects);
    if (panel.road) panel.road.textContent = region.road;
    if (panel.water) panel.water.textContent = String(region.water);
    if (panel.count) {
      panel.count.textContent = "Region " + String(ORDER.indexOf(id) + 1).padStart(2, "0") + " of 07";
    }
    if (panel.bar) panel.bar.style.width = region.share + "%";
    if (panel.works && region.works) {
      panel.works.innerHTML = region.works.map(function (item) {
        return "<li>" + item + "</li>";
      }).join("");
    }

    mapGroups.forEach(function (group) {
      var active = group.getAttribute("data-region") === id;
      group.classList.toggle("is-active", active);
    });
    regionButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-region-btn") === id));
    });
    if (focusButton) {
      var current = document.querySelector('[data-region-btn="' + id + '"]');
      if (current) current.focus();
    }
  }

  regionButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectRegion(button.getAttribute("data-region-btn"), false);
    });
  });

  mapGroups.forEach(function (group) {
    group.addEventListener("click", function () {
      selectRegion(group.getAttribute("data-region"), false);
    });
    group.addEventListener("mouseenter", function () {
      group.classList.add("is-hover");
    });
    group.addEventListener("mouseleave", function () {
      group.classList.remove("is-hover");
    });
  });

  /* Keyboard: arrow keys move between region buttons. */
  regionButtons.forEach(function (button, index) {
    button.addEventListener("keydown", function (event) {
      var step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      var next = (index + step + ORDER.length) % ORDER.length;
      selectRegion(ORDER[next], true);
    });
  });

  if (panel.name) selectRegion(DEFAULT_REGION, false);

  /* Form -------------------------------------------------------------- */
  var form = document.querySelector("[data-form]");
  if (form) {
    var note = form.querySelector("[data-form-note]");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var setError = function (id, message) {
      var target = form.querySelector('[data-error-for="' + id + '"]');
      if (target) target.textContent = message || "";
    };

    var fields = [
      { id: "f-name", test: function () { return form.name.value.trim().length > 1; }, message: "Please tell us your name." },
      { id: "f-email", test: function () { return emailPattern.test(form.email.value.trim()); }, message: "That email address does not look complete." },
      { id: "f-region", test: function () { return form.region.value !== ""; }, message: "Choose the region you live in." }
    ];

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var valid = true;
      fields.forEach(function (field) {
        var input = document.getElementById(field.id);
        var ok = field.test();
        setError(field.id, ok ? "" : field.message);
        if (!ok) valid = false;
        if (input) {
          input.setAttribute("aria-invalid", ok ? "false" : "true");
        }
      });

      var consent = form.querySelector("input[name=consent]");
      if (consent && !consent.checked) {
        valid = false;
        if (note) note.textContent = "Please agree to the data policy before sending.";
        consent.focus();
        return;
      }

      if (!valid) {
        if (note) note.textContent = "";
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (!note) return;
      var name = form.name.value.trim().split(" ")[0];
      var region = form.region.value;
      note.textContent =
        "Thank you, " + name + ". In production this would go straight to the " + region +
        " branch office, and a branch officer would call you before the next meeting. This demonstration site does not send data.";
      form.querySelector(".btn--submit").textContent = "Application ready";
    });

    form.addEventListener("input", function (event) {
      var field = event.target.closest(".field");
      if (!field) return;
      var input = field.querySelector("input, select");
      if (input) input.removeAttribute("aria-invalid");
      var error = field.querySelector(".field__error");
      if (error) error.textContent = "";
    });
  }
})()      
;