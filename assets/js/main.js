/* A-Z Tax & Accounting — minimal, dependency-free behaviours */
(function () {
  "use strict";

  // Sticky header border
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    var close = function () {
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && window.innerWidth <= 820) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  // Scroll reveal
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }

  // Contact form: Formspree AJAX submission with in-page confirmation.
  // Formspree answers with CORS headers and JSON when the request carries
  // Accept: application/json, so the visitor never leaves the page.
  var form = document.getElementById("contact-form");
  if (form && window.fetch && window.FormData) {
    var submitBtn = form.querySelector('button[type="submit"]');
    var btnHtml = submitBtn ? submitBtn.innerHTML : "";
    var successPanel = document.getElementById("form-success");
    var errorPanel = document.getElementById("form-error");
    var formNote = document.getElementById("form-note");
    var loadedAt = Date.now();
    var sending = false;

    var resetButton = function () {
      sending = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = btnHtml;
      }
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      var honey = form.querySelector('[name="_gotcha"]');
      if (honey && honey.value) return;
      if (Date.now() - loadedAt < 3000) return;
      sending = true;
      if (errorPanel) errorPanel.hidden = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
      }

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        if (successPanel) {
          form.hidden = true;
          if (formNote) formNote.hidden = true;
          successPanel.hidden = false;
          successPanel.focus();
          successPanel.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      }).catch(function () {
        resetButton();
        if (errorPanel) {
          errorPanel.hidden = false;
          errorPanel.focus();
        }
      });
    });
  }

  // Year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
