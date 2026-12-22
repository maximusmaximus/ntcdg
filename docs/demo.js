/* Interactive 8-Card Sample Reader & Copy Helpers for NTCDG GitHub Pages */
(function () {
  "use strict";

  var DECK = [
    {
      position: 1,
      numeral: "0",
      short: "Fool",
      slug: "01-the-fool",
      title: "The Starlight Wanderer",
      canonical_title: "The Fool",
      arcana: "Major Arcana",
      image: "assets/cards/01-the-fool.webp",
      qr_svg: "assets/cards/qr-01-the-fool.svg",
      qr_url: "https://maximusmaximus.github.io/ntcdg/?card=01-the-fool#live-demo",
      prod_url: "https://decks.grok.me/c/astral-loom-k7m2qx/01-the-fool",
      description: "A cloaked traveler steps onto a crystalline cliff beneath an eight-pointed portal sun while a small white hound leaps beside their heels.",
      upright: "Begin before every map is drawn. Trust curiosity, unguarded wonder, and the threshold opening directly under your feet.",
      reversed: "Hesitation at the cliff edge, over-planning away the magic, or leaping strictly to escape stillness.",
      symbols: ["loyal small dog", "cliff edge", "eight-pointed sun", "traveler staff"]
    },
    {
      position: 2,
      numeral: "I",
      short: "Magician",
      slug: "02-the-magician",
      title: "The Astral Weaver",
      canonical_title: "The Magician",
      arcana: "Major Arcana",
      image: "assets/cards/02-the-magician.webp",
      qr_svg: "assets/cards/qr-02-the-magician.svg",
      qr_url: "https://maximusmaximus.github.io/ntcdg/?card=02-the-magician#live-demo",
      prod_url: "https://decks.grok.me/c/astral-loom-k7m2qx/02-the-magician",
      description: "Beneath a golden infinity loop, a suspended diamond prism refracts starlight onto an obsidian altar.",
      upright: "Channel scattered inspiration into deliberate craft; you already hold every instrument the work requires.",
      reversed: "Unfocused talent, cleverness without devotion, or leaving visions hovering ungrounded.",
      symbols: ["infinity lemniscate", "altar", "crystalline wand", "chalice"]
    },
    {
      position: 3,
      numeral: "II",
      short: "Priestess",
      slug: "03-the-high-priestess",
      title: "Keeper of the Indigo Veil",
      canonical_title: "The High Priestess",
      arcana: "Major Arcana",
      image: "assets/cards/03-the-high-priestess.webp",
      qr_svg: "assets/cards/qr-03-the-high-priestess.svg",
      qr_url: "https://maximusmaximus.github.io/ntcdg/?card=03-the-high-priestess#live-demo",
      prod_url: "https://decks.grok.me/c/astral-loom-k7m2qx/03-the-high-priestess",
      description: "Between twin gold-inscribed pillars, a crescent moon crowns quiet tidal waters behind a translucent star-stitched veil.",
      upright: "Listen beneath surface noise. Secret knowledge ripens in silence, dream, and unhurried intuition.",
      reversed: "Ignoring inner knowing, seeking external applause for private truth, or rushing sacred timing.",
      symbols: ["twin pillars", "crescent moon", "pomegranate veil", "tidal water"]
    },
    {
      position: 4,
      numeral: "III",
      short: "Empress",
      slug: "04-the-empress",
      title: "Sovereign of Wild Bloom",
      canonical_title: "The Empress",
      arcana: "Major Arcana",
      image: "assets/cards/04-the-empress.webp",
      qr_svg: "assets/cards/qr-04-the-empress.svg",
      qr_url: "https://maximusmaximus.github.io/ntcdg/?card=04-the-empress#live-demo",
      prod_url: "https://decks.grok.me/c/astral-loom-k7m2qx/04-the-empress",
      description: "A twelve-star halo arches over lush nocturnal ferns, golden grain arcs, and luminous botanical abundance.",
      upright: "Nourish what wants to grow; generosity, sensory beauty, and patient tending multiply everything you touch.",
      reversed: "Creative depletion, tending everyone's garden except your own, or withholding warmth.",
      symbols: ["crown of twelve stars", "golden wheat", "venus shield", "river"]
    },
    {
      position: 5,
      numeral: "IX",
      short: "Hermit",
      slug: "05-the-hermit",
      title: "Lantern on the Glass Peak",
      canonical_title: "The Hermit",
      arcana: "Major Arcana",
      image: "assets/cards/05-the-hermit.webp",
      qr_svg: "assets/cards/qr-05-the-hermit.svg",
      qr_url: "https://maximusmaximus.github.io/ntcdg/?card=05-the-hermit#live-demo",
      prod_url: "https://decks.grok.me/c/astral-loom-k7m2qx/05-the-hermit",
      description: "Atop a midnight summit, a hexagonal lantern cradles a six-pointed star casting steady gold across dark snow.",
      upright: "Step back into quiet solitude; your own small lantern illuminates the exact next foothold — and guides others from afar.",
      reversed: "Isolation out of pride, dimming your lamp, or refusing wise companionship when the descent begins.",
      symbols: ["six-pointed star lantern", "mountain peak", "staff"]
    },
    {
      position: 6,
      numeral: "XVII",
      short: "Star",
      slug: "06-the-star",
      title: "Wellspring of Eight Stars",
      canonical_title: "The Star",
      arcana: "Major Arcana",
      image: "assets/cards/06-the-star.webp",
      qr_svg: "assets/cards/qr-06-the-star.svg",
      qr_url: "https://maximusmaximus.github.io/ntcdg/?card=06-the-star#live-demo",
      prod_url: "https://decks.grok.me/c/astral-loom-k7m2qx/06-the-star",
      description: "A radiant eight-pointed compass star blazes above seven sister stars while twin streams of cyan and gold replenish the night sea.",
      upright: "Renewal after storm, clear hope, creative generosity, and alignment with your truest northern star.",
      reversed: "Doubting your own radiance, creative drought, or forgetting to refill the well.",
      symbols: ["eight-pointed star", "seven smaller stars", "flowing water", "pool"]
    },
    {
      position: 7,
      numeral: "XVIII",
      short: "Moon",
      slug: "07-the-moon",
      title: "Twin Towers of Silver Tide",
      canonical_title: "The Moon",
      arcana: "Major Arcana",
      image: "assets/cards/07-the-moon.webp",
      qr_svg: "assets/cards/qr-07-the-moon.svg",
      qr_url: "https://maximusmaximus.github.io/ntcdg/?card=07-the-moon#live-demo",
      prod_url: "https://decks.grok.me/c/astral-loom-k7m2qx/07-the-moon",
      description: "A winding violet tide-path threads between two silent watchtowers toward a luminous crescent moon.",
      upright: "Walk gently through uncertainty and dream-logic; not every shadow is danger — some are thresholds.",
      reversed: "Mist lifting after confusion, releasing nocturnal fears, and recognizing illusion for what it is.",
      symbols: ["twin towers", "crescent moon", "winding path", "tidal pool"]
    },
    {
      position: 8,
      numeral: "XIX",
      short: "Sun",
      slug: "08-the-sun",
      title: "Solstice of Living Gold",
      canonical_title: "The Sun",
      arcana: "Major Arcana",
      image: "assets/cards/08-the-sun.webp",
      qr_svg: "assets/cards/qr-08-the-sun.svg",
      qr_url: "https://maximusmaximus.github.io/ntcdg/?card=08-the-sun#live-demo",
      prod_url: "https://decks.grok.me/c/astral-loom-k7m2qx/08-the-sun",
      description: "Sixteen golden solar rays burst around a warm ivory disc illuminating cosmic wildflowers.",
      upright: "Uncomplicated joy, vitality, creative radiance, and warmth meant to be shared openly.",
      reversed: "Temporary cloud cover, modest understatement of your gift, or needing rest in the shade.",
      symbols: ["radiant sun", "sunflowers", "solar rays"]
    }
  ];

  // Copy buttons on code examples
  document.querySelectorAll(".code-wrap").forEach(function (wrap) {
    var pre = wrap.querySelector("pre");
    if (!pre) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(pre.innerText).then(function () {
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = "Copy"; }, 1600);
      });
    });
    wrap.appendChild(btn);
  });

  var root = document.querySelector("[data-demo-reader]");
  if (!root) return;

  var idx = 0;
  var flipped = false;
  var reversed = false;

  var flipInner = root.querySelector("[data-flip-inner]");
  var frontImg = root.querySelector("[data-card-front]");
  var qrImg = root.querySelector("[data-card-qr]");
  var counterEl = root.querySelector("[data-counter]");
  var titleEl = root.querySelector("[data-title]");
  var chipNumEl = root.querySelector("[data-chip-num]");
  var chipCanonEl = root.querySelector("[data-chip-canon]");
  var chipOrientEl = root.querySelector("[data-chip-orient]");
  var uprightEl = root.querySelector("[data-upright]");
  var reversedEl = root.querySelector("[data-reversed]");
  var descEl = root.querySelector("[data-description]");
  var symbolsEl = root.querySelector("[data-symbols]");
  var prodSlugEl = root.querySelector("[data-prod-slug]");
  var secUpright = root.querySelector("[data-sec-upright]");
  var secReversed = root.querySelector("[data-sec-reversed]");
  var btnPrev = root.querySelector("[data-prev]");
  var btnNext = root.querySelector("[data-next]");
  var btnFlip = root.querySelector("[data-flip]");
  var btnOrient = root.querySelector("[data-orient]");
  var btnDraw = root.querySelector("[data-draw]");
  var btnShare = root.querySelector("[data-share]");
  var stripEl = root.querySelector("[data-strip]");
  var stageEl = root.querySelector("[data-stage]");

  // Build thumbnail strip
  var thumbBtns = DECK.map(function (c, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "strip-item";
    b.setAttribute("aria-label", c.numeral + " " + c.title);
    var im = document.createElement("img");
    im.src = c.image;
    im.alt = "";
    im.loading = "lazy";
    var cap = document.createElement("span");
    cap.textContent = c.numeral + " · " + c.short;
    b.appendChild(im);
    b.appendChild(cap);
    b.addEventListener("click", function () {
      goTo(i, 0, true);
    });
    stripEl.appendChild(b);
    return b;
  });

  function syncUrl(card) {
    try {
      var u = new URL(window.location.href);
      u.searchParams.set("card", card.slug);
      window.history.replaceState(null, "", u.pathname + u.search + window.location.hash);
    } catch (e) {
      /* ignore file:// URL errors */
    }
  }

  function render(slideDir) {
    var c = DECK[idx];
    frontImg.src = c.image;
    frontImg.alt = c.title + " (" + c.canonical_title + ")";
    frontImg.classList.toggle("is-reversed", reversed);
    qrImg.src = c.qr_svg;
    qrImg.alt = "QR code for " + c.title;

    flipInner.classList.toggle("is-flipped", flipped);
    btnFlip.textContent = flipped ? "↻ Flip to Card Front" : "↻ Flip to QR Back";
    btnFlip.setAttribute("aria-pressed", flipped ? "true" : "false");

    btnOrient.textContent = reversed ? "☾ Reversed" : "☀ Upright";
    btnOrient.setAttribute("aria-pressed", reversed ? "true" : "false");

    counterEl.textContent = c.position + " / " + DECK.length;
    titleEl.textContent = c.title;
    chipNumEl.textContent = "Arcana " + c.numeral;
    chipCanonEl.textContent = "traditionally " + c.canonical_title;
    chipOrientEl.textContent = reversed ? "Reversed Reading" : "Upright Reading";
    chipOrientEl.classList.toggle("is-rev", reversed);

    uprightEl.textContent = c.upright;
    reversedEl.textContent = c.reversed;
    descEl.textContent = c.description;
    prodSlugEl.textContent = c.prod_url;

    secUpright.classList.toggle("is-active-reading", !reversed);
    secReversed.classList.toggle("is-active-reading", reversed);

    symbolsEl.textContent = "";
    c.symbols.forEach(function (s) {
      var li = document.createElement("li");
      li.textContent = s;
      symbolsEl.appendChild(li);
    });

    thumbBtns.forEach(function (b, i) {
      b.classList.toggle("active", i === idx);
    });

    if (slideDir) {
      var cls = slideDir > 0 ? "anim-next" : "anim-prev";
      stageEl.classList.remove("anim-next", "anim-prev");
      void stageEl.offsetWidth;
      stageEl.classList.add(cls);
    }
  }

  function goTo(newIdx, dir, updateQuery) {
    idx = (newIdx + DECK.length) % DECK.length;
    render(dir);
    if (updateQuery) syncUrl(DECK[idx]);
  }

  btnPrev.addEventListener("click", function () { goTo(idx - 1, -1, true); });
  btnNext.addEventListener("click", function () { goTo(idx + 1, 1, true); });

  btnFlip.addEventListener("click", function () {
    flipped = !flipped;
    render(0);
  });

  // Clicking the card stage itself flips between front art & printed QR back
  stageEl.addEventListener("click", function (ev) {
    if (ev.target.closest("button, a")) return;
    flipped = !flipped;
    render(0);
  });

  btnOrient.addEventListener("click", function () {
    reversed = !reversed;
    if (flipped) flipped = false;
    render(0);
  });

  btnDraw.addEventListener("click", function () {
    var pick = idx;
    if (DECK.length > 1) {
      while (pick === idx) {
        pick = Math.floor(Math.random() * DECK.length);
      }
    }
    reversed = Math.random() < 0.32;
    flipped = false;
    goTo(pick, 1, true);
  });

  btnShare.addEventListener("click", function () {
    var c = DECK[idx];
    navigator.clipboard.writeText(c.qr_url).then(function () {
      var old = btnShare.textContent;
      btnShare.textContent = "✓ Gift Link Copied!";
      setTimeout(function () { btnShare.textContent = old; }, 1700);
    });
  });

  // Touch swipe on card stage & reading container
  var touchStartX = null;
  var touchStartY = null;
  root.addEventListener("touchstart", function (ev) {
    if (ev.touches.length !== 1) return;
    touchStartX = ev.touches[0].clientX;
    touchStartY = ev.touches[0].clientY;
  }, { passive: true });

  root.addEventListener("touchend", function (ev) {
    if (touchStartX === null || !ev.changedTouches.length) return;
    var dx = ev.changedTouches[0].clientX - touchStartX;
    var dy = ev.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) goTo(idx + 1, 1, true);
      else goTo(idx - 1, -1, true);
    }
  }, { passive: true });

  // Keyboard left / right navigation when reader is in view or focused
  document.addEventListener("keydown", function (ev) {
    if (ev.target && /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
    var rect = root.getBoundingClientRect();
    var visible = rect.bottom > 80 && rect.top < window.innerHeight - 80;
    if (!visible) return;
    if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      goTo(idx - 1, -1, true);
    } else if (ev.key === "ArrowRight") {
      ev.preventDefault();
      goTo(idx + 1, 1, true);
    } else if (ev.key === "f" || ev.key === "F") {
      flipped = !flipped;
      render(0);
    }
  });

  // Deep-link support: ?card=06-the-star or ?flip=1
  try {
    var params = new URLSearchParams(window.location.search);
    var wanted = params.get("card");
    if (params.get("flip") === "1") flipped = true;
    if (wanted) {
      var found = DECK.findIndex(function (c) { return c.slug === wanted; });
      if (found >= 0) {
        idx = found;
        setTimeout(function () {
          var sec = document.getElementById("live-demo");
          if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    }
  } catch (e) {
    /* ignore */
  }

  render(0);
})();
