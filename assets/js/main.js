/* M.A.D Landscape Services — site interactions (vanilla JS, deferred) */
(function () {
  "use strict";

  /* ---- Mobile nav toggle ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // close when a link is tapped
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    // close on escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---- Scroll reveal (IntersectionObserver) ---- */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    if (!("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---- Current year in footer ---- */
  var y = document.querySelectorAll("[data-year]");
  if (y.length) {
    var year = new Date().getFullYear();
    y.forEach(function (el) { el.textContent = year; });
  }

  /* ---- Quote / contact form validation ---- */
  var form = document.querySelector("[data-validate]");
  if (form) {
    var status = form.querySelector(".form-status");

    function setError(field, msg) {
      var input = field.querySelector("input, select, textarea");
      var err = field.querySelector(".field-error");
      if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg || "";
      return !msg;
    }

    function validateField(input) {
      var field = input.closest(".field");
      if (!field) return true;
      var val = (input.value || "").trim();
      if (input.hasAttribute("required") && !val) {
        return setError(field, "This field is required.");
      }
      if (input.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        return setError(field, "Please enter a valid email address.");
      }
      if (input.type === "tel" && val && val.replace(/[^0-9]/g, "").length < 10) {
        return setError(field, "Please enter a valid phone number.");
      }
      return setError(field, "");
    }

    form.querySelectorAll("input, select, textarea").forEach(function (input) {
      if (input.classList.contains("hp-field")) return;
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        var field = input.closest(".field");
        if (field && field.querySelector("input[aria-invalid='true'], select[aria-invalid='true'], textarea[aria-invalid='true']")) {
          validateField(input);
        }
      });
    });

    // Mirror optional SMS consent checkboxes into their hidden yes/no fields
    form.querySelectorAll("input[type='checkbox'][data-consent]").forEach(function (box) {
      var hidden = form.querySelector("input[type='hidden'][name='" + box.getAttribute("data-consent") + "']");
      if (!hidden) return;
      var sync = function () { hidden.value = box.checked ? "yes" : "no"; };
      box.addEventListener("change", sync);
      sync();
    });

    form.addEventListener("submit", function (e) {
      // Honeypot: silently drop bots
      var hp = form.querySelector(".hp-field");
      if (hp && hp.value) { e.preventDefault(); return; }

      var ok = true;
      var firstBad = null;
      form.querySelectorAll("input, select, textarea").forEach(function (input) {
        if (input.classList.contains("hp-field")) return;
        if (!validateField(input)) { ok = false; if (!firstBad) firstBad = input; }
      });

      if (!ok) {
        e.preventDefault();
        if (status) { status.dataset.state = "error"; status.textContent = "Please fix the highlighted fields and try again."; }
        if (firstBad) firstBad.focus();
        return;
      }

      // If the action is still the placeholder, demo the success state instead of navigating away.
      var action = form.getAttribute("action") || "";
      if (action.indexOf("FORM_ENDPOINT") !== -1 || action === "" || action === "#") {
        e.preventDefault();
        if (status) {
          status.dataset.state = "success";
          status.textContent = "Thanks! Your request was validated. Connect a Formspree endpoint to start receiving these messages.";
        }
        form.reset();
      }
    });
  }
})();
