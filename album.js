/* =====================================================================
   ★★★  CUSTOMISATION SECTION  —  EDIT ONLY THIS PART  ★★★
   Keep the quotation marks "..." and the commas.
   If your text contains a double quote, write it as \"
   ===================================================================== */

const CONFIG = {
  mainHeading: "A Little Album of Memories",
  introSubtitle: "Some moments become memories. Some memories become forever.",
  buttonText: "Explore Our Memories",

  galleryHeading: "Our Memories Together",
  galleryHint: "Tap a photograph to open it fully",

  closingHeading: "Beyond These Moments...",
  closingSubtitle: "Thanks A lot to become our mentor, the best class teacher and give us so many lovely moment together ♥️",

  // The message sits between the two backticks ` `. Line breaks are kept.
  closingMessage: `Dear Ma'am,

These photographs capture only a few moments of the time we've spent together. But the lessons, memories, laughter and inspiration you've given us will always remain special.

Thank you for being an important part of our journey.

With love and gratitude,`,

  senderName: "The boys(but ye banaya Maine hai>⁠.⁠< Arya)",
  footerText: "Made with love, for someone who made things different"
};

/* PHOTOS: one { ... } block per memory. Delete or copy a block to remove or add.
   File names are case-sensitive on GitHub: photo1.jpg is NOT Photo1.JPG
   Optional: add  position: "top"  to a block if heads are cut off in the gallery. */
const memories = [
  { image: "images/photo1.jpg",  title: "The Class 🌟",         caption: "The old us😹" },
  { image: "images/photo2.jpg",  title: "The day you were leaving",       caption: "Talking and motivating us🌸" },
  { image: "images/photo3.jpg",  title: "The enjoyable moments✨",         caption: "Always clicking pictures together 😹" },
  { image: "images/photo4.jpg",  title: "The best pic of us together ❤️",  caption: "Just thecday was a lil sad" },
  { image: "images/photo5.jpg",  title: "Last photo with us as BES students 🫶🏻",          caption: "At the homemade home tution centre 😸" },
  { image: "images/photo6.jpg",  title: "Our most special 💫",         caption: "Raju sirr(Baido🤭)" },
  { image: "images/photo7.jpg",  title: "Sarmate hue sir 😋",        caption: "Maths class me bs vlogging krte the😁" },
  { image: "images/photo8.jpg",  title: "All of us smiling together",     caption: "Nostalgia moments 🥹" },
  { image: "images/photo9.jpg",  title: "The Boss 😎",      caption: "With her gang🤘🏻" },
  { image: "images/photo10.jpg", title: "Us doing timepass",         caption: " missing those Random photoshoots❤️‍🩹" },
  { image: "images/photo11.jpg", title: "Enjoying the day(⁠ ⁠╹⁠▽⁠╹⁠ ⁠)",          caption: "Surely the memorable dayss🫠" },
  { image: "images/photo12.jpg", title: "Peak Nostalgia (⁠ ⁠ꈍ⁠ᴗ⁠ꈍ⁠)",        caption: "Celebrating Bihu for the first time" },
  { image: "images/photo13.jpg", title: "Us on the farewell day ༎ຶ⁠‿⁠༎ຶ",         caption: "Wished to see you and Bhargav sir that day🫠" },
  { image: "images/photo14.jpg", title: "Ma'am With the boys 🤘🏻",         caption: "And specially with our lovely baido😆" },
  { image: "images/photo15.jpg", title: "Us on bharagav sir ki sadi😌",        caption: "The moment we reunited (⁠ ⁠ꈍ⁠ᴗ⁠ꈍ⁠)" },
  
  
];

/* =====================================================================
   END OF CUSTOMISATION — no need to edit below this line
   ===================================================================== */

(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Texts ---------- */
  const texts = {
    mainHeading: "mainHeading", subtitle: "introSubtitle", exploreBtn: "buttonText",
    galleryHeading: "galleryHeading", galleryHint: "galleryHint",
    closingHeading: "closingHeading", closingSubtitle: "closingSubtitle",
    message: "closingMessage", sender: "senderName", footerText: "footerText"
  };
  Object.keys(texts).forEach((id) => { $(id).textContent = CONFIG[texts[id]]; });
  document.title = CONFIG.mainHeading;

  const altFor = (m, i) => "Memory " + (i + 1) + ": " + m.title + ". " + m.caption;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  /* ---------- Gallery ---------- */
  const gallery = $("gallery");
  const cards = memories.map((m, i) => {
    const item = el("article", "memory reveal style-" + (i % 6));
    const card = el("button", "card");
    card.type = "button";
    card.setAttribute("aria-label", "Open memory " + (i + 1) + ": " + m.title + ". " + m.caption);
    const photo = el("span", "photo");
    const img = el("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = altFor(m, i);
    img.style.objectPosition = m.position || "center";
    img.onerror = () => {
      img.remove();
      photo.appendChild(el("span", "placeholder", "✦ Photo coming soon (" + m.image + ")"));
    };
    img.src = m.image;
    photo.appendChild(img);
    const text = el("span", "text");
    text.append(el("span", "title", m.title), el("span", "caption", m.caption));
    card.append(photo, text);
    card.addEventListener("click", () => openBox(i));
    item.appendChild(card);
    gallery.appendChild(item);
    return card;
  });

  /* ---------- Scroll reveals ---------- */
  function startReveals() {
    const items = document.querySelectorAll(".reveal");
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((n) => n.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    items.forEach((n) => observer.observe(n));
  }

  /* ---------- Opening screen ---------- */
  $("exploreBtn").addEventListener("click", () => {
    $("exploreBtn").disabled = true;
    $("album").hidden = false;
    window.scrollTo(0, 0);
    $("intro").classList.add("leaving");
    setTimeout(() => {
      $("intro").hidden = true;
      document.body.classList.remove("locked");
      startReveals();
      $("galleryHeading").focus({ preventScroll: true });
    }, reduced ? 0 : 800);
  });

  /* ---------- Particles & parallax ---------- */
  if (!reduced) {
    for (let i = 0; i < 22; i++) {
      const p = el("span", "particle");
      const size = 2 + Math.random() * 3;
      p.style.width = p.style.height = size + "px";
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDuration = 14 + Math.random() * 16 + "s";
      p.style.animationDelay = -Math.random() * 30 + "s";
      p.style.setProperty("--sway", Math.random() * 80 - 40 + "px");
      $("particles").appendChild(p);
    }
    const orbs = document.querySelectorAll(".orb");
    let waiting = false;
    window.addEventListener("scroll", () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(() => {
        orbs.forEach((o) => {
          // gentle wave keeps the orbs on screen on long pages
          const y = Math.sin(window.scrollY * o.dataset.speed / 40) * 70;
          o.style.transform = "translate3d(0," + y + "px,0)";
        });
        waiting = false;
      });
    }, { passive: true });
  }

  /* ---------- Lightbox ---------- */
  const box = $("lightbox"), figure = $("lbFigure"), big = $("lbImage"), missing = $("lbMissing");
  let current = 0, isOpen = false, swapTimer, closeTimer;

  function show(i) {
    current = (i + memories.length) % memories.length;
    const m = memories[current];
    missing.hidden = true;
    big.hidden = false;
    big.onerror = () => {
      big.hidden = true;
      missing.hidden = false;
      missing.textContent = "✦ Photo coming soon (" + m.image + ")";
    };
    big.alt = altFor(m, current);
    big.src = m.image;
    $("lbTitle").textContent = m.title;
    $("lbCaption").textContent = m.caption;
    $("lbCount").textContent = (current + 1) + " of " + memories.length;
    // preload neighbours for smooth swiping
    [1, -1].forEach((d) => { new Image().src = memories[(current + d + memories.length) % memories.length].image; });
  }

  function go(step) {
    clearTimeout(swapTimer);
    figure.classList.add("changing");
    swapTimer = setTimeout(() => { show(current + step); figure.classList.remove("changing"); }, reduced ? 0 : 220);
  }

  function setBackground(inactive) {
    $("album").inert = inactive;
    document.body.classList.toggle("locked", inactive);
  }

  function openBox(i) {
    clearTimeout(closeTimer);
    isOpen = true;
    show(i);
    box.hidden = false;
    setBackground(true);
    requestAnimationFrame(() => box.classList.add("open"));
    $("lbClose").focus();
    try { history.pushState({ lightbox: true }, ""); } catch (e) { /* not essential */ }
  }

  function hideBox() {
    if (!isOpen) return;
    isOpen = false;
    clearTimeout(swapTimer);
    figure.classList.remove("changing");
    box.classList.remove("open");
    setBackground(false);
    cards[current].focus({ preventScroll: true });
    cards[current].scrollIntoView({ block: "nearest" });
    closeTimer = setTimeout(() => { box.hidden = true; }, reduced ? 0 : 350);
  }

  // The phone's Back button also closes the photo
  function closeBox() {
    if (history.state && history.state.lightbox) history.back();
    else hideBox();
  }
  window.addEventListener("popstate", hideBox);

  $("lbClose").addEventListener("click", closeBox);
  $("lbPrev").addEventListener("click", () => go(-1));
  $("lbNext").addEventListener("click", () => go(1));

  document.addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") closeBox();
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "Tab") {
      const buttons = [$("lbClose"), $("lbPrev"), $("lbNext")];
      const at = buttons.indexOf(document.activeElement);
      buttons[(at + (e.shiftKey ? 2 : 1)) % 3].focus();
      e.preventDefault();
    }
  });

  // Swipe left / right (ignores pinch-zoom)
  let startX = null, startY = 0;
  figure.addEventListener("touchstart", (e) => {
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
    startY = e.touches[0].clientY;
  }, { passive: true });
  figure.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  }, { passive: true });
})();
