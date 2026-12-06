// Dawn Alliance — site behaviour.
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
    ".secretariat li"
  ];
  var revealTargets = document.querySelectorAll(revealGroups.join(","));
  if (revealTargets.length && "IntersectionObserver" in window && !reduced) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealTargets.forEach(function (el, i) {
      el.setAttribute("data-reveal", "");
      el.style.transitionDelay = Math.min((i % 4) * 70, 210) + "ms";
      revealObserver.observe(el);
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
      works: ["Kélimane North water plant", "Riverfront works, phases 1—3", "Port road, 42 km"]
    },
    ndamba: {
      name: "Ndamba",
      note: "The Ndamba solar field and the highway that now carries the country’s freight in three hours twenty. Population 1.24 million.",
      projects: 98,
      road: "296 km",
      water: 96,
      share: 18,
      works: ["Ndamba solar field, 140 MW", "Kélimane—Ndamba highway", "Ndamba logistics park"]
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
        setError("f-name", "");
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