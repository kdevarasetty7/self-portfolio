(function () {
  "use strict";

  var intro = document.getElementById("intro");
  if (intro) {
    window.setTimeout(function () {
      intro.classList.add("is-hidden");
    }, 2000);
  }

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  root.classList.add("reveal-ready");

  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  function revealAll() {
    revealEls.forEach(function (el) {
      el.classList.add("is-revealed");
    });
  }

  if (reduceMotion.matches) {
    revealAll();
  } else if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach(function (el, index) {
      var delay = (index % 4) * 80;
      el.style.setProperty("--reveal-delay", delay + "ms");
      observer.observe(el);
    });
  } else {
    revealAll();
  }

  var header = document.querySelector(".site-header");
  var progressBar = document.getElementById("progress-bar");
  var menuToggle = document.getElementById("menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle("is-scrolled", y > 12);
    }

    if (progressBar) {
      var scrollable = document.documentElement.scrollHeight - window.innerHeight;
      var progress = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
      progressBar.style.transform = "scaleX(" + progress + ")";
    }
  }

  var scrollTicking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        onScroll();
        scrollTicking = false;
      });
    },
    { passive: true }
  );
  onScroll();

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("menu-open", open);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    mobileMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
        var href = link.getAttribute("href");
        if (href && href.length > 1) {
          var target = document.querySelector(href);
          if (target) {
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
          }
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (mobileMenu.classList.contains("is-open") && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    var desktopQuery = window.matchMedia("(min-width: 901px)");
    var handleDesktopChange = function (event) {
      if (event.matches) setMenu(false);
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    var savedTheme = localStorage.getItem("theme");
    var theme = savedTheme || "dark";
    root.setAttribute("data-theme", theme);
    themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";

    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      themeToggle.textContent = next === "dark" ? "🌙" : "☀️";
    });
  }

  var calc = document.getElementById("bed-calc");
  if (calc) {
    var layers = document.getElementById("layers");
    var tnt = document.getElementById("tnt");
    var defenders = document.getElementById("defenders");
    var layersOut = document.getElementById("layers-out");
    var tntOut = document.getElementById("tnt-out");
    var defendersOut = document.getElementById("defenders-out");
    var integrityFill = document.getElementById("integrity-fill");
    var integrity = document.getElementById("integrity");
    var breakTime = document.getElementById("break-time");
    var tntMatch = document.getElementById("tnt-match");
    var calcStatus = document.getElementById("calc-status");
    var surprise = document.getElementById("surprise-calc");
    var reset = document.getElementById("reset-calc");
    var defaults = { layers: 3, tnt: 12, defenders: 2 };

    function calculate(announce) {
      var layerValue = Number(layers.value);
      var tntValue = Number(tnt.value);
      var defenderValue = Number(defenders.value);

      var integrityValue = Math.max(
        5,
        Math.min(100, Math.round(100 - layerValue * 18 + tntValue * 2.5 - defenderValue * 6))
      );
      var breakSeconds = Math.max(
        4,
        Math.round(layerValue * 11 - tntValue * 1.4 + defenderValue * 4)
      );
      var tntToMatch = Math.max(0, Math.round(layerValue * 7 - defenderValue * 2));

      layersOut.textContent = layerValue;
      tntOut.textContent = tntValue;
      defendersOut.textContent = defenderValue;
      integrityFill.style.width = integrityValue + "%";
      integrity.textContent = integrityValue + "%";
      breakTime.textContent = breakSeconds + "s";
      tntMatch.textContent = tntToMatch + " TNT";

      if (announce && calcStatus) {
        calcStatus.textContent =
          "Bed integrity " +
          integrityValue +
          " percent. Rough break window " +
          breakSeconds +
          " seconds. TNT to match: " +
          tntToMatch +
          ".";
      }
    }

    calc.addEventListener("input", function () {
      calculate(false);
    });

    calc.addEventListener("change", function () {
      calculate(true);
    });

    if (surprise) {
      surprise.addEventListener("click", function () {
        layers.value = String(Math.floor(Math.random() * 5) + 1);
        tnt.value = String(Math.floor(Math.random() * 51));
        defenders.value = String(Math.floor(Math.random() * 5) + 1);
        calculate(true);
      });
    }

    if (reset) {
      reset.addEventListener("click", function () {
        layers.value = String(defaults.layers);
        tnt.value = String(defaults.tnt);
        defenders.value = String(defaults.defenders);
        calculate(true);
      });
    }

    calculate(false);
  }

  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxClose = document.getElementById("lightbox-close");
  var galleryCards = document.querySelectorAll(".gallery-card[data-img]");

  function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  galleryCards.forEach(function (card) {
    card.addEventListener("click", function () {
      openLightbox(card.getAttribute("data-img"));
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(card.getAttribute("data-img"));
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  var toast = document.getElementById("toast");
  var toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return fallbackCopy(text);
        }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.left = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);

    var succeeded = false;
    try {
      succeeded = document.execCommand("copy");
    } catch (error) {
      succeeded = false;
    }

    document.body.removeChild(area);
    return succeeded;
  }

  var copyButtons = document.querySelectorAll("[data-copy]");

  copyButtons.forEach(function (button) {
    if (!button.dataset.original) {
      button.dataset.original = button.textContent.trim();
    }

    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy") || "";
      copyText(text).then(function (success) {
        if (success) {
          button.textContent = "Copied!";
          button.classList.add("is-copied");
          showToast("Copied " + text);
          window.setTimeout(function () {
            button.textContent = button.dataset.original;
            button.classList.remove("is-copied");
          }, 1800);
        } else {
          showToast("Could not copy automatically. Select the text and copy manually.");
        }
      });
    });
  });
})();
