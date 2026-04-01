(function () {
  "use strict";

  var navbar = document.getElementById("navbar");
  var logoImg = document.querySelector(".navbar__logo img");

  function onScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
      if (logoImg) {
        logoImg.src = "img/SignZen Azul.png";
      }
    } else {
      navbar.classList.remove("scrolled");
      if (logoImg) {
        logoImg.src = "img/SignZen Blanco.png";
      }
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById("burger");
  var mobileMenu = document.getElementById("mobile-menu") || document.getElementById("mobileMenu");

  burger.addEventListener("click", function () {
    var isOpen = mobileMenu.classList.toggle("open");
    burger.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    mobileMenu.setAttribute("aria-hidden", isOpen ? "false" : "true");
    burger.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  var mobileDropdownTriggers = mobileMenu.querySelectorAll(
    ".navbar__mobile-dropdown-trigger"
  );
  mobileDropdownTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var isExpanded = trigger.getAttribute("aria-expanded") === "true";
      // Cerrar todos los otros dropdowns abiertos
      mobileDropdownTriggers.forEach(function (other) {
        if (other !== trigger) {
          other.setAttribute("aria-expanded", "false");
          var otherMenu = other.nextElementSibling;
          if (otherMenu) otherMenu.classList.remove("open");
        }
      });
      // Toggle el actual
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      var menu = trigger.nextElementSibling;
      if (menu) menu.classList.toggle("open", !isExpanded);
    });
  });

  var mobileLinks = mobileMenu.querySelectorAll(".navbar__mobile-link, .navbar__mobile-dropdown-item, .navbar__mobile-cta a");
  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      mobileMenu.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
      burger.setAttribute("aria-label", "Abrir menú");
    });
  });

  var fadeEls = document.querySelectorAll(".fade-up");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    fadeEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  var form = document.getElementById("contact-form");
  var successBox = document.getElementById("contact-success");
  var submitBtn = document.getElementById("submit-btn");
  var submitLabel = document.getElementById("submit-label");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = "Enviando...";

      var spinner = document.createElement("span");
      spinner.style.cssText =
        "display:inline-block;width:.9rem;height:.9rem;" +
        "border:2px solid rgba(255,255,255,.3);border-top-color:#fff;" +
        "border-radius:50%;animation:spin .7s linear infinite;" +
        "margin-right:.5rem;vertical-align:middle;";
      submitBtn.prepend(spinner);

      setTimeout(function () {
        form.hidden = true;
        successBox.hidden = false;
      }, 1200);
    });
  }

})();
