/* =========================================================
   South India Sengunthar Mahajana Sangam — site script
   ========================================================= */

(function () {
  "use strict";

  const LANG_KEY = "sssms_lang";

  /* ---------- Partial include (header/footer) ---------- */
  function includePartials() {
    const nodes = document.querySelectorAll("[data-include]");
    const jobs = Array.from(nodes).map((node) => {
      const file = node.getAttribute("data-include");
      return fetch(file)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load " + file);
          return res.text();
        })
        .then((html) => {
          node.innerHTML = html;
        })
        .catch(() => {
          node.innerHTML = "";
        });
    });
    return Promise.all(jobs);
  }

  /* ---------- Language toggle ---------- */
  function getLang() {
    return localStorage.getItem(LANG_KEY) || "ta";
  }

  function applyLang(lang) {
    document.body.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang === "ta" ? "ta" : "en");
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langBtn === lang);
      btn.setAttribute("aria-pressed", btn.dataset.langBtn === lang ? "true" : "false");
    });
    localStorage.setItem(LANG_KEY, lang);
  }

  function initLangToggle() {
    applyLang(getLang());
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang-btn]");
      if (btn) applyLang(btn.dataset.langBtn);
    });
  }

  /* ---------- Mobile nav ---------- */
  function initMobileNav() {
    document.addEventListener("click", (e) => {
      const toggle = e.target.closest(".nav-toggle-btn");
      const nav = document.querySelector(".main-nav");
      if (toggle && nav) {
        nav.classList.toggle("open");
        const expanded = nav.classList.contains("open");
        toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
        return;
      }
      const link = e.target.closest(".main-nav a");
      if (link && nav) nav.classList.remove("open");
    });
  }

  /* ---------- Mark active nav link ---------- */
  function markActiveNav() {
    const path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".main-nav a[data-page]").forEach((a) => {
      if (a.dataset.page === path) {
        a.classList.add("active");
        const sub = a.closest(".has-sub");
        if (sub) sub.querySelector(".sub-trigger").classList.add("active");
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || targets.length === 0) {
      targets.forEach((t) => t.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    targets.forEach((t) => io.observe(t));
  }

  /* ---------- Gallery filter ---------- */
  function initGalleryFilter() {
    const filterBar = document.querySelector(".filter-row");
    if (!filterBar) return;
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      document.querySelectorAll(".gallery-item").forEach((item) => {
        const match = cat === "all" || item.dataset.category === cat;
        item.style.display = match ? "" : "none";
      });
    });
  }

  /* ---------- Donation amount chips ---------- */
  function initDonationChips() {
    const wrap = document.querySelector(".donate-amounts");
    if (!wrap) return;
    const customField = document.querySelector("#donate-custom");
    wrap.addEventListener("click", (e) => {
      const chip = e.target.closest(".amount-chip");
      if (!chip) return;
      wrap.querySelectorAll(".amount-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      if (customField) customField.value = chip.dataset.amount;
    });
  }

  /* ---------- Form handling (static-site friendly demo submit) ---------- */
  function initForms() {
    document.querySelectorAll("form[data-demo-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const successEl = form.parentElement.querySelector(".form-success");
        if (successEl) {
          successEl.classList.add("show");
          successEl.setAttribute("tabindex", "-1");
          successEl.focus();
        }
        form.reset();
      });
    });
  }


  /* ---------- Maligai: daily / monthly rate switch ---------- */
  function initRateSwitch() {
    const sw = document.querySelector(".rate-switch");
    if (!sw) return;
    document.body.setAttribute("data-rate", "daily");
    sw.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      sw.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.body.setAttribute("data-rate", btn.dataset.rate);
    });
  }

  /* ---------- Mithiran: in-page PDF reader ---------- */
  function initMagazineReader() {
    const reader = document.getElementById("reader");
    if (!reader) return;
    const frameWrap = reader.querySelector(".reader-frame");
    const titleEl = reader.querySelector("[data-reader-title]");
    const dl = reader.querySelector("[data-reader-download]");
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-read-pdf]");
      if (!btn) return;
      e.preventDefault();
      const url = btn.dataset.readPdf;
      titleEl.textContent = btn.dataset.title || "";
      dl.href = url;
      reader.classList.add("open");
      frameWrap.innerHTML = "";
      fetch(url, { method: "HEAD" })
        .then((res) => {
          if (!res.ok) throw new Error("missing");
          const f = document.createElement("iframe");
          f.src = url;
          f.title = btn.dataset.title || "Magazine issue";
          frameWrap.appendChild(f);
        })
        .catch(() => {
          frameWrap.innerHTML = '<div class="reader-msg"><span class="lang-ta">இந்த இதழ் விரைவில் பதிவேற்றப்படும்.</span><span class="lang-en">This issue will be uploaded soon.</span></div>';
        });
      reader.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ---------- Footer year ---------- */
  function setYear() {
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    includePartials().then(() => {
      initLangToggle();
      initMobileNav();
      markActiveNav();
      setYear();
    });
    initReveal();
    initGalleryFilter();
    initDonationChips();
    initForms();
    initRateSwitch();
    initMagazineReader();

    // Re-run reveal after partials paint content that may include .reveal nodes
    setTimeout(initReveal, 300);
  });
})();
