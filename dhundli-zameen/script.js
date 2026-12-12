/* ==========================================================
   DHUNDLI ZAMEEN — concept homepage interactions (v2)
   Vanilla JS, no dependencies. Works by opening index.html.
   ========================================================== */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const img = (id, w, h, extra = "") =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}${extra}&q=80`;
  const pkr = (n) => "PKR " + n.toLocaleString("en-PK");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const smooth = reduceMotion ? "auto" : "smooth";

  /* ---------- Product data (demo) ---------- */
  const PRODUCTS = [
    { id: "dz01", name: "Gul Booti Block-Print Kurta", coll: "Block Print", price: 8900, tag: "New",
      photo: "1745313452052-0e4e341f326c", fp: "&crop=focalpoint&fp-x=0.5&fp-y=0.4", zoom: "&fp-x=0.5&fp-y=0.5",
      desc: "Ivory cotton, hand block-printed with a scattered rose booti. Each impression lands slightly differently — no two are the same.",
      keys: "kurta block print ivory white floral rose cotton women" },
    { id: "dz02", name: "Kora Cotton Kurta & Indigo Pyjama", coll: "Natural Dye", price: 7500,
      photo: "1731577506253-0fd9cd00ab7f", fp: "&crop=focalpoint&fp-x=0.5&fp-y=0.45", zoom: "&fp-x=0.5&fp-y=0.62",
      desc: "A relaxed kurta in undyed kora cotton, paired with a striped pyjama coloured in indigo.",
      keys: "kurta indigo kora cotton natural dye pyjama women blue" },
    { id: "dz03", name: "Kattha Chikankari Kurta", coll: "Chikankari", price: 11800, tag: "Handworked",
      photo: "1708534419572-6e6614a53ca1", fp: "&crop=focalpoint&fp-x=0.5&fp-y=0.45", zoom: "&fp-x=0.55&fp-y=0.55",
      desc: "Deep kattha-brown cotton with white shadow-work chikankari across the yoke and sleeves.",
      keys: "kurta chikankari embroidery maroon brown kattha women" },
    { id: "dz04", name: "Neel Paisley Shirt-Dress", coll: "Natural Dye", price: 9400,
      photo: "1760287364219-160c234ded00", fp: "&crop=focalpoint&fp-x=0.5&fp-y=0.4", zoom: "&fp-x=0.5&fp-y=0.55",
      desc: "Indigo ground, rust paisley. A long button-through shirt-dress with a soft gathered skirt.",
      keys: "dress indigo blue paisley natural dye shirt women neel" },
    { id: "dz05", name: "Raat Rani Embroidered Set", coll: "Limited Edition", price: 16500, tag: "Limited",
      photo: "1796370930388-e6b859e5e526", fp: "&crop=focalpoint&fp-x=0.45&fp-y=0.45", zoom: "&fp-x=0.47&fp-y=0.5",
      desc: "Black cotton with ivory threadwork, made in a small run from a single bolt of rescued cloth.",
      keys: "set black embroidered limited edition kurta women raat rani" },
    { id: "dz06", name: "Gulabi Block-Print Two-Piece", coll: "Block Print", price: 8200,
      photo: "1741847639057-b51a25d42892", fp: "&crop=focalpoint&fp-x=0.5&fp-y=0.45", zoom: "&fp-x=0.5&fp-y=0.5",
      desc: "Faded-rose cotton with an all-over hand block print; kurta and matching straight pants.",
      keys: "kurta pink rose block print two piece set women gulabi" },
    { id: "dz07", name: "Leftover Denim Rilli Jacket", coll: "Rilli & Patchwork", price: 14900, tag: "Zero-waste",
      photo: "1778865576241-6739d4a6aa95", fp: "&crop=focalpoint&fp-x=0.5&fp-y=0.28", zoom: "&fp-x=0.55&fp-y=0.25",
      desc: "Pieced from mill-rejected denim and offcuts in the spirit of rilli appliqué — every patch is placed by hand.",
      keys: "jacket denim patchwork rilli zero waste upcycled unisex blue" },
    { id: "dz08", name: "Safed Khaddar Kurta", coll: "Men's Edition", price: 7900,
      photo: "1734418038940-2e5ee6a1b478", fp: "&crop=focalpoint&fp-x=0.5&fp-y=0.42", zoom: "&fp-x=0.5&fp-y=0.5",
      desc: "An undyed khaddar kurta for men — loose through the body, quiet in detail, made to soften with every wash.",
      keys: "men kurta white khaddar mens edition cotton safed" }
  ];
  const FILTERS = ["All", "Block Print", "Natural Dye", "Chikankari", "Rilli & Patchwork", "Men's Edition", "Limited Edition"];
  const SIZES = ["XS", "S", "M", "L", "XL"];

  /* ---------- Image fallback (never show a broken image) ---------- */
  function guardImage(el) {
    const fail = () => {
      if (el.classList.contains("card__alt")) { el.remove(); return; }
      el.parentElement && el.parentElement.classList.add("img-fallback");
    };
    if (el.complete && el.naturalWidth === 0 && el.currentSrc) fail();
    el.addEventListener("error", fail, { once: true });
  }
  $$("img").forEach(guardImage);
  $("#year").textContent = new Date().getFullYear();

  /* ==========================================================
     TEXT SPLITTING
     ========================================================== */
  // headings: split at <br> into masked lines
  $$("[data-split]").forEach((el) => {
    const parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts.map((p) => `<span class="line"><span>${p.trim()}</span></span>`).join("");
  });

  // intro paragraph: wrap each word so it can "ink in" on scroll
  const wordsEl = $("[data-words]");
  if (wordsEl) {
    const wrap = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) frag.appendChild(document.createTextNode(t));
            else { const s = document.createElement("span"); s.className = "w"; s.textContent = t; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrap(n);
      });
    };
    wrap(wordsEl);
  }
  const words = wordsEl ? $$(".w", wordsEl) : [];

  /* ==========================================================
     PRELOADER → HERO ENTRANCE
     ========================================================== */
  const loader = $("#loader");
  const heroEl = $(".hero");
  const started = performance.now();
  let entered = false;
  function enter() {
    if (entered) return;
    entered = true;
    const wait = reduceMotion ? 0 : Math.max(0, 1900 - (performance.now() - started));
    setTimeout(() => {
      loader.classList.add("is-done");
      setTimeout(() => heroEl.classList.add("is-in"), reduceMotion ? 0 : 450);
      startSlides();
    }, wait);
  }
  if (document.readyState === "complete") enter();
  else window.addEventListener("load", enter);
  setTimeout(enter, 3200); // never keep visitors waiting on slow images

  /* ==========================================================
     HERO SLIDESHOW (auto, dots, swipe)
     ========================================================== */
  const slides = $$(".hero__slide");
  const dots = $$("#heroDots button");
  const heroNo = $("#heroNo");
  let current = 0;
  let timer = null;

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === current));
    dots.forEach((d, k) => {
      d.classList.remove("is-active");
      if (k === current) { void d.offsetWidth; d.classList.add("is-active"); }
    });
    heroNo.textContent = String(current + 1).padStart(2, "0");
  }
  function startSlides() {
    if (reduceMotion) return;
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), 6000);
  }
  dots.forEach((d, k) => d.addEventListener("click", () => { show(k); startSlides(); }));
  document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(timer) : entered && startSlides()));

  let tx = null;
  heroEl.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  heroEl.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) { show(current + (dx < 0 ? 1 : -1)); startSlides(); }
    tx = null;
  }, { passive: true });

  /* ==========================================================
     SCROLL-DRIVEN EFFECTS (one rAF loop)
     ========================================================== */
  const nav = $("#nav");
  const progress = $("#progress");
  const heroSlides = $("#heroSlides");
  const heroContent = $(".hero__content");
  const campaign = $(".campaign");
  const campaignImg = $(".campaign__bg img");
  const parallaxEls = $$("[data-parallax]");
  const collGrid = $("#collGrid");
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const heroH = heroEl.offsetHeight;
    const docH = document.documentElement.scrollHeight - vh;

    // progress bar
    progress.style.transform = `scaleX(${docH > 0 ? y / docH : 0})`;

    // nav: solid after hero, hides on scroll down, returns on scroll up
    const pastHero = y > heroH - 90;
    nav.classList.toggle("is-solid", pastHero);
    const menuOpen = document.body.classList.contains("locked");
    if (!menuOpen) nav.classList.toggle("is-hidden", pastHero && y > lastY + 4 && y > heroH + 200);
    if (y < lastY - 4) nav.classList.remove("is-hidden");
    lastY = y;

    if (!reduceMotion) {
      // hero parallax + fade
      if (y < heroH) {
        heroSlides.style.transform = `translate3d(0, ${y * 0.28}px, 0)`;
        heroContent.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
        heroContent.style.opacity = String(Math.max(0, 1 - y / (heroH * 0.75)));
      }
      // campaign background drift
      const r = campaign.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        const p = (vh - r.top) / (vh + r.height);
        campaignImg.style.transform = `translate3d(0, ${((p - 0.5) * -14).toFixed(2)}%, 0)`;
      }
      // small parallax on story/campaign images
      parallaxEls.forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.bottom < 0 || b.top > vh) return;
        const p = (b.top + b.height / 2 - vh / 2) / vh;
        el.style.translate = `0 ${(p * parseFloat(el.dataset.parallax) * 6).toFixed(1)}px`;
      });
    }

    // intro words ink in as the paragraph moves up the screen
    if (words.length) {
      const b = wordsEl.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.85 - b.top) / (b.height + vh * 0.35)));
      const lit = reduceMotion ? words.length : Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < lit));
    }
    ticking = false;
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // swipe progress for the mobile collection carousel
  const hint = $(".swipe-hint");
  collGrid.addEventListener("scroll", () => {
    const max = collGrid.scrollWidth - collGrid.clientWidth;
    hint.style.setProperty("--p", max > 0 ? (0.2 + 0.8 * collGrid.scrollLeft / max).toFixed(3) : 1);
  }, { passive: true });

  /* active nav link */
  const navLinks = $$("[data-nav]");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["top", "collections", "new", "story", "contact"].forEach((id) => spy.observe(document.getElementById(id)));

  /* ==========================================================
     REVEAL ON SCROLL
     ========================================================== */
  // Elements that start fully clipped (clip-path) have zero visible area, so the
  // browser never reports them as "on screen". We watch their parent instead.
  const waiting = new Map(); // watched element -> elements to reveal
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      (waiting.get(e.target) || [e.target]).forEach((el) => el.classList.add("is-in"));
      waiting.delete(e.target);
      revealer.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  const observeReveals = (root = document) =>
    $$(".reveal, .img-reveal, [data-split], .stitch, .footer__word, .card:not(.is-in)", root).forEach((el) => {
      const watch = el.matches(".img-reveal, .stitch") ? el.parentElement : el;
      if (!waiting.has(watch)) waiting.set(watch, []);
      waiting.get(watch).push(el);
      revealer.observe(watch);
    });
  observeReveals();
  // safety net: anything still hidden after a while (e.g. very fast scrolling) is shown
  window.addEventListener("load", () => setTimeout(() => {
    const vh = window.innerHeight;
    $$(".img-reveal:not(.is-in), .reveal:not(.is-in), .stitch:not(.is-in)").forEach((el) => {
      if (el.parentElement.getBoundingClientRect().top < vh) el.classList.add("is-in");
    });
  }, 4000));

  /* ==========================================================
     MAGNETIC BUTTONS (desktop only)
     ========================================================== */
  if (finePointer && !reduceMotion) {
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
        btn.firstElementChild.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; btn.firstElementChild.style.transform = ""; });
    });
  }

  /* ==========================================================
     OVERLAYS
     ========================================================== */
  const scrim = $("#scrim");
  let openPanel = null;
  let lastFocus = null;

  function openOverlay(el, focusEl) {
    closeOverlay(true);
    lastFocus = document.activeElement;
    openPanel = el;
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    scrim.hidden = false;
    document.body.classList.add("locked");
    nav.classList.remove("is-hidden");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.classList.add("is-open");
      scrim.classList.add("is-on");
      if (focusEl && finePointer) setTimeout(() => focusEl.focus({ preventScroll: true }), 200);
    }));
  }
  function closeOverlay(instant) {
    if (!openPanel) return;
    const el = openPanel;
    openPanel = null;
    el.classList.remove("is-open");
    el.style.transform = "";
    el.setAttribute("aria-hidden", "true");
    scrim.classList.remove("is-on");
    document.body.classList.remove("locked");
    const done = () => { if (el.matches("[role=dialog]") && !el.classList.contains("is-open")) el.hidden = true; if (!openPanel) scrim.hidden = true; };
    instant ? done() : setTimeout(done, 700);
    if (!instant && lastFocus && finePointer) lastFocus.focus({ preventScroll: true });
  }
  scrim.addEventListener("click", () => { closeOverlay(); closeMenu(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeOverlay(); closeMenu(); } });

  /* ---------- Mobile menu ---------- */
  const menu = $("#mobileMenu");
  const menuBtn = $("#menuOpen");
  function openMenu() { menu.classList.add("is-open"); menu.setAttribute("aria-hidden", "false"); menuBtn.setAttribute("aria-expanded", "true"); document.body.classList.add("locked"); }
  function closeMenu() {
    if (!menu.classList.contains("is-open")) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    menuBtn.setAttribute("aria-expanded", "false");
    if (!openPanel) document.body.classList.remove("locked");
  }
  menuBtn.addEventListener("click", openMenu);
  $("#menuClose").addEventListener("click", closeMenu);

  /* ==========================================================
     PRODUCTS & FILTERS
     ========================================================== */
  const grid = $("#products");
  const filterBar = $("#filters");
  let activeFilter = "All";

  FILTERS.forEach((f) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.textContent = f;
    b.setAttribute("aria-selected", f === activeFilter ? "true" : "false");
    b.addEventListener("click", () => setFilter(f));
    filterBar.appendChild(b);
  });

  function setFilter(f, instant) {
    const next = FILTERS.includes(f) ? f : "All";
    $$("button", filterBar).forEach((b) => {
      const on = b.textContent === next;
      b.setAttribute("aria-selected", on ? "true" : "false");
      if (on) b.scrollIntoView({ behavior: smooth, block: "nearest", inline: "center" });
    });
    if (next === activeFilter && grid.children.length) return;
    activeFilter = next;
    if (instant || reduceMotion) { renderProducts(); return; }
    grid.classList.add("is-fading");
    setTimeout(() => { renderProducts(); grid.classList.remove("is-fading"); }, 320);
  }

  function renderProducts() {
    const list = activeFilter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.coll === activeFilter);
    grid.innerHTML = list.length ? list.map((p, i) => `
      <article class="card" style="transition-delay:${(i % 4) * 90}ms" data-id="${p.id}">
        <div class="card__media">
          <img class="card__main" loading="lazy" src="${img(p.photo, 700, 933, p.fp)}" alt="${p.name}">
          <img class="card__alt" loading="lazy" src="${img(p.photo, 700, 933, "&crop=focalpoint" + p.zoom + "&fp-z=1.8")}" alt="" aria-hidden="true">
          ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}
          <div class="card__actions">
            <button type="button" data-action="quick">Quick View</button>
            <button type="button" data-action="add">Add to Bag</button>
          </div>
          <button type="button" class="card__add-mobile" data-action="add" aria-label="Add ${p.name} to bag">+</button>
        </div>
        <div class="card__info">
          <div><h3 class="card__name">${p.name}</h3><p class="card__coll">${p.coll}</p></div>
          <p class="card__price">${pkr(p.price)}</p>
        </div>
      </article>`).join("")
      : `<p class="empty">New pieces for this collection are being made.</p>`;
    $$("img", grid).forEach(guardImage);
    observeReveals(grid);
  }
  renderProducts();

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const p = PRODUCTS.find((x) => x.id === card.dataset.id);
    const action = e.target.closest("[data-action]")?.dataset.action;
    if (action === "add") addToCart(p.id, "M");
    else if (action === "quick" || e.target.closest(".card__media") || e.target.closest(".card__name")) openQuickView(p);
  });

  /* collection tiles → filter New Arrivals + scroll there */
  $$("[data-collection]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      setFilter(el.dataset.collection);
      $("#new").scrollIntoView({ behavior: smooth });
    });
  });
  $$("[data-collection-link]").forEach((el) => el.addEventListener("click", () => setFilter("All")));

  /* ==========================================================
     QUICK VIEW (modal on desktop, draggable bottom sheet on mobile)
     ========================================================== */
  const qv = $("#qv");
  let qvProduct = null;
  let qvSize = "M";

  function openQuickView(p) {
    qvProduct = p;
    qvSize = "M";
    const qvImg = $("#qvImg");
    qvImg.parentElement.classList.remove("img-fallback");
    qvImg.src = img(p.photo, 900, 1200, p.fp);
    qvImg.alt = p.name;
    guardImage(qvImg);
    $("#qvColl").textContent = p.coll;
    $("#qvTitle").textContent = p.name;
    $("#qvPrice").textContent = pkr(p.price);
    $("#qvDesc").textContent = p.desc;
    $("#qvSizes").innerHTML = SIZES.map((s) => `<button type="button" aria-pressed="${s === qvSize}">${s}</button>`).join("");
    qv.scrollTop = 0;
    openOverlay(qv, $("#qvClose"));
  }
  $("#qvSizes").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    qvSize = b.textContent;
    $$("#qvSizes button").forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
  });
  $("#qvAdd").addEventListener("click", () => { addToCart(qvProduct.id, qvSize); closeOverlay(); });
  $("#qvClose").addEventListener("click", () => closeOverlay());

  // drag the sheet down to dismiss (mobile)
  let dragY = null, dragDelta = 0;
  qv.addEventListener("touchstart", (e) => {
    if (window.innerWidth > 900 || qv.scrollTop > 0) return;
    dragY = e.touches[0].clientY; dragDelta = 0;
  }, { passive: true });
  qv.addEventListener("touchmove", (e) => {
    if (dragY === null) return;
    dragDelta = Math.max(0, e.touches[0].clientY - dragY);
    if (dragDelta > 0) { qv.classList.add("is-dragging"); qv.style.transform = `translateY(${dragDelta}px)`; }
  }, { passive: true });
  qv.addEventListener("touchend", () => {
    if (dragY === null) return;
    qv.classList.remove("is-dragging");
    if (dragDelta > 110) closeOverlay(); else qv.style.transform = "";
    dragY = null;
  });

  /* ==========================================================
     CART
     ========================================================== */
  const STORE_KEY = "dz-demo-bag";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch (_) { cart = []; }
  cart = cart.filter((l) => PRODUCTS.some((p) => p.id === l.id));
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (_) { /* storage unavailable — keep in memory */ } };

  function addToCart(id, size) {
    const line = cart.find((l) => l.id === id && l.size === size);
    line ? line.qty++ : cart.push({ id, size, qty: 1 });
    save();
    renderCart();
    const p = PRODUCTS.find((x) => x.id === id);
    toast(`${p.name} · ${size} — added to your bag`);
    const badge = $("#bagCount");
    badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
    if (navigator.vibrate && !finePointer) navigator.vibrate(12);
  }

  function renderCart() {
    const count = cart.reduce((n, l) => n + l.qty, 0);
    const total = cart.reduce((n, l) => n + l.qty * PRODUCTS.find((p) => p.id === l.id).price, 0);
    const badge = $("#bagCount");
    badge.textContent = count;
    badge.classList.toggle("has-items", count > 0);
    $("#cartCountHead").textContent = count;
    $("#cartTotal").textContent = pkr(total);
    $("#checkout").disabled = count === 0;

    $("#cartItems").innerHTML = cart.length ? cart.map((l, i) => {
      const p = PRODUCTS.find((x) => x.id === l.id);
      return `
      <div class="cart-item" data-i="${i}" style="animation-delay:${i * 60}ms">
        <div class="cart-item__img"><img src="${img(p.photo, 200, 266, p.fp)}" alt="${p.name}"></div>
        <div>
          <h4>${p.name}</h4>
          <small>${p.coll} · Size ${l.size}</small>
          <div class="qty">
            <button type="button" data-q="-1" aria-label="Decrease quantity">&minus;</button>
            <span>${l.qty}</span>
            <button type="button" data-q="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="cart-item__side">
          <span>${pkr(p.price * l.qty)}</span>
          <button type="button" class="cart-item__remove" data-remove>Remove</button>
        </div>
      </div>`;
    }).join("") : `
      <div class="cart__empty">
        <p>Your bag is empty.</p>
        <small>Every piece is made for you after you order.</small>
        <a href="#new" class="btn btn--ghost" id="cartBrowse"><span>Browse new arrivals</span></a>
      </div>`;
    $$("#cartItems img").forEach(guardImage);
  }

  $("#cartItems").addEventListener("click", (e) => {
    if (e.target.closest("#cartBrowse")) {
      e.preventDefault();
      closeOverlay();
      setTimeout(() => $("#new").scrollIntoView({ behavior: smooth }), 300);
      return;
    }
    const row = e.target.closest(".cart-item");
    if (!row) return;
    const i = +row.dataset.i;
    const q = e.target.closest("[data-q]");
    if (q) { cart[i].qty += +q.dataset.q; if (cart[i].qty < 1) cart.splice(i, 1); }
    if (e.target.closest("[data-remove]")) cart.splice(i, 1);
    save();
    renderCart();
  });

  $("#cartOpen").addEventListener("click", () => openOverlay($("#cart"), $("#cartClose")));
  $("#cartClose").addEventListener("click", () => closeOverlay());
  $("#checkout").addEventListener("click", () => {
    if (cart.length) toast("Design prototype — checkout will connect to the live store.");
  });
  renderCart();

  /* ==========================================================
     SEARCH
     ========================================================== */
  const search = $("#search");
  const sInput = $("#searchInput");
  const sResults = $("#searchResults");

  $("#searchOpen").addEventListener("click", () => { openOverlay(search, sInput); runSearch(sInput.value); if (!finePointer) setTimeout(() => sInput.focus(), 350); });
  $("#searchClose").addEventListener("click", () => closeOverlay());
  $("#searchHints").addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    sInput.value = b.dataset.q;
    runSearch(b.dataset.q);
  });
  sInput.addEventListener("input", () => runSearch(sInput.value));
  sInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); sInput.blur(); } });

  function runSearch(raw) {
    const q = raw.trim().toLowerCase();
    if (!q) { sResults.innerHTML = ""; return; }
    const terms = q.split(/\s+/);
    const hits = PRODUCTS.filter((p) => terms.every((t) => (p.name + " " + p.coll + " " + p.keys).toLowerCase().includes(t)));
    const safe = raw.replace(/[<>&"]/g, "");
    sResults.innerHTML = hits.length ? hits.map((p, i) => `
      <button type="button" class="sr-item" data-id="${p.id}" style="animation-delay:${i * 50}ms">
        <span class="thumb"><img src="${img(p.photo, 160, 212, p.fp)}" alt=""></span>
        <span><strong>${p.name}</strong><small>${p.coll} · ${pkr(p.price)}</small></span>
      </button>`).join("")
      : `<p class="sr-empty">Nothing for <em>“${safe}”</em> yet — try block print, indigo or kurta.</p>`;
    $$("img", sResults).forEach(guardImage);
  }
  sResults.addEventListener("click", (e) => {
    const b = e.target.closest(".sr-item");
    if (!b) return;
    const p = PRODUCTS.find((x) => x.id === b.dataset.id);
    closeOverlay(true);
    setTimeout(() => openQuickView(p), 60);
  });

  /* ==========================================================
     NEWSLETTER
     ========================================================== */
  const form = $("#newsletter");
  const msg = $("#newsletterMsg");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = form.email.value.trim();
    form.classList.remove("has-error");
    msg.className = "letter__msg";
    if (!v) return fail("Please enter your email address.");
    if (!emailRe.test(v)) return fail("That doesn’t look like a valid email — please check it.");
    msg.classList.add("is-ok");
    msg.textContent = "Thank you — the next letter from the workshop will find you.";
    form.reset();
    form.email.blur();
  });
  function fail(text) {
    void form.offsetWidth;
    form.classList.add("has-error");
    msg.classList.add("is-error");
    msg.textContent = text;
    form.email.focus();
  }
  form.email.addEventListener("input", () => {
    form.classList.remove("has-error");
    if (msg.classList.contains("is-error")) { msg.textContent = ""; msg.className = "letter__msg"; }
  });

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(text) {
    const t = $("#toast");
    t.textContent = text;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-on"), 2800);
  }

  /* ---------- In-page links: smooth scroll, close overlays/menu first ---------- */
  $$('a[href^="#"]').forEach((a) => {
    if (a.hasAttribute("data-collection") || a.id === "cartBrowse") return;
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id === "#top" ? null : $(id);
      if (id !== "#top" && !target) return;
      e.preventDefault();
      const wasMenu = menu.classList.contains("is-open");
      closeMenu();
      closeOverlay(true);
      setTimeout(() => {
        if (id === "#top") window.scrollTo({ top: 0, behavior: smooth });
        else target.scrollIntoView({ behavior: smooth });
      }, wasMenu ? 380 : 0);
    });
  });
})();
