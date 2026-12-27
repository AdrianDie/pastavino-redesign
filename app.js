(function () {
  "use strict";

  var heroVideo = document.getElementById("heroVideo");
  if (heroVideo) {
    if (window.matchMedia("(max-width: 900px)").matches) {
      var assetBase = heroVideo.getAttribute("poster").replace(/hero-poster\.webp$/, "");
      heroVideo.poster = assetBase + "hero-poster-mobile.webp";
      heroVideo.querySelector("source").src = assetBase + "hero-loop-mobile.mp4";
      heroVideo.load();
    }
    heroVideo.preload = "auto";
    var tryPlay = function () {
      var p = heroVideo.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          ["click", "scroll", "touchstart", "keydown"].forEach(function (evt) {
            document.addEventListener(evt, tryPlay, { once: true, passive: true });
          });
        });
      }
    };
    tryPlay();
  }

  /* Header: solid background after scrolling past hero start */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile off-canvas nav */
  var hamburger = document.getElementById("hamburger");
  var navClose = document.getElementById("navClose");
  var mainNav = document.getElementById("mainNav");
  var navScrim = document.getElementById("navScrim");

  function openNav() {
    mainNav.classList.add("is-open");
    navScrim.classList.add("is-open");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeNav() {
    mainNav.classList.remove("is-open");
    navScrim.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  hamburger.addEventListener("click", openNav);
  navClose.addEventListener("click", closeNav);
  navScrim.addEventListener("click", closeNav);
  mainNav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeNav);
  });

  /* Menu category tabs */
  var tabs = document.querySelectorAll(".menu-tab");
  var panels = document.querySelectorAll(".menu-panel");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = tab.getAttribute("data-tab");
      tabs.forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      panels.forEach(function (p) {
        var match = p.getAttribute("data-panel") === target;
        p.classList.toggle("is-active", match);
        if (match) {
          p.removeAttribute("hidden");
        } else {
          p.setAttribute("hidden", "");
        }
      });
    });
  });

  /* Scroll reveal via IntersectionObserver */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Google Ads: bord, takeaway og telefon. Måles på lenken, ikke knappeteksten.
  var adsClicks = [
    ['booking.gastroplanner.no', 'AW-17305551721/0vxLCOH3wJUdEOmG97tA'],
    ['order.gastroplanner.no', 'AW-17305551721/bCqqCN63rNYdEOmG97tA'],
    ['tel:', 'AW-17305551721/Ke14COG3rNYdEOmG97tA']
  ];
  window.dataLayer = window.dataLayer || [];
  document.addEventListener('click', function (e) {
    if (!window.samtykkeTil || !window.samtykkeTil('ads')) return;
    var a = e.target.closest('a[href]');
    if (!a) return;
    adsClicks.forEach(function (c) {
      if (a.href.indexOf(c[0]) > -1) (function () { window.dataLayer.push(arguments); })('event', 'conversion', { send_to: c[1] });
    });
  });
})();
