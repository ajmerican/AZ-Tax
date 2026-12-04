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

  // Contact form: submit in place, never leave the page
  var form = document.getElementById("contact-form");
  if (form && window.fetch && window.FormData) {
    var submitBtn = form.querySelector('button[type="submit"]');
    var btnLabel = submitBtn ? submitBtn.innerHTML : "";
    var successPanel = document.getElementById("contact-success");
    var errorPanel = document.getElementById("contact-error");
    var action = form.getAttribute("action") || "";
    var endpoint = action.replace("formsubmit.co/", "formsubmit.co/ajax/");
    var nameField = form.querySelector('[name="name"]');
    var email = "imran@a-ztaxandaccounting.ca";

    var showError = function () {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = btnLabel; }
      if (errorPanel) {
        errorPanel.innerHTML = "That did not send. Please email <a href=\"mailto:" + email +
          "\">" + email + "</a> or call <a href=\"tel:+12896525309\">289-652-5309</a> and we will pick it up from there.";
        errorPanel.hidden = false;
        errorPanel.focus();
      }
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (errorPanel) { errorPanel.hidden = true; errorPanel.textContent = ""; }
      if (form.querySelector('[name="_honey"]') && form.querySelector('[name="_honey"]').value) return;

      var payload = {};
      new FormData(form).forEach(function (value, key) {
        if (key.charAt(0) !== "_") payload[key] = value;
      });
      payload._subject = "Website enquiry — A-Z Tax & Accounting";
      payload._template = "table";

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending…"; }

      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json().catch(function () { return {}; });
      }).then(function (result) {
        if (result && String(result.success) === "false") throw new Error("rejected");
        var firstName = nameField && nameField.value ? nameField.value.trim().split(/\s+/)[0] : "";
        form.hidden = true;
        if (successPanel) {
          var heading = successPanel.querySelector("h3");
          if (heading && firstName && firstName.length < 40) {
            heading.textContent = "Thank you, " + firstName + " — your message is with us";
          }
          successPanel.hidden = false;
          successPanel.focus();
        }
      }).catch(showError);
    });
  }

  // Year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
