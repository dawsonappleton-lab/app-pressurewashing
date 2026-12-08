(function () {
  var yearNodes = document.querySelectorAll(".js-year");
  var year = String(new Date().getFullYear());
  for (var i = 0; i < yearNodes.length; i++) yearNodes[i].textContent = year;

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var bar = document.querySelector(".sticky-cta");
  var anchor = document.querySelector(".hero, .page-hero");
  if (bar && anchor && !document.getElementById("quote-form") && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      bar.classList.toggle("is-visible", !entries[0].isIntersecting);
    }, { threshold: 0.15 });
    observer.observe(anchor);
  }

  var form = document.getElementById("quote-form");
  if (!form) return;

  /*
    TODO(Dawson): set FORM_ENDPOINT to your Formspree URL, for example
    "https://formspree.io/f/xxxxxxxx". The previous placeholder page posted to
    https://formspree.io/f/xaenozdb — confirm that inbox before reusing it.
    Until FORM_ENDPOINT is a real Formspree URL, submit opens the visitor's
    email app instead.

    TODO(Dawson): confirm QUOTE_EMAIL is the public quote inbox.
    Do not reuse the Oklahoma phone number on this site.
  */
  var FORM_ENDPOINT = "TODO";
  var QUOTE_EMAIL = "contact@app-enterprises.com";

  form.addEventListener("submit", function (event) {
    var honey = form.querySelector("[name='_gotcha']");
    if (honey && honey.value) {
      event.preventDefault();
      return;
    }

    if (FORM_ENDPOINT.indexOf("https://formspree.io/") === 0) {
      form.setAttribute("action", FORM_ENDPOINT);
      form.setAttribute("method", "POST");
      return;
    }

    event.preventDefault();
    var data = new FormData(form);
    var lines = [];
    data.forEach(function (value, key) {
      if (!key || key.charAt(0) === "_") return;
      lines.push(key + ": " + String(value).trim());
    });
    var body = lines.join("\n");
    var status = document.getElementById("form-status");
    var copy = document.getElementById("form-copy");
    var fallback = document.getElementById("form-fallback");
    if (status) {
      status.hidden = false;
      status.textContent = "Your email app should open with this quote addressed to " + QUOTE_EMAIL + ". If it does not, copy the message below and send it yourself. The online form is not connected yet.";
    }
    if (fallback) fallback.hidden = false;
    if (copy) copy.value = body;
    window.location.href = "mailto:" + encodeURIComponent(QUOTE_EMAIL)
      + "?subject=" + encodeURIComponent("Quote request — APP Pressure Washing")
      + "&body=" + encodeURIComponent(body);
  });
})();
