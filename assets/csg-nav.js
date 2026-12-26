/* Shared menu behaviour: mark the current section, and close open menus on Escape or a press outside. The menu works without this. */
(function () {
  "use strict";
  function start() {
    var here = location.hostname.split(".")[0], path = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
    var section = "";
    if (here === "academy" || here === "learning") section = "academy";
    else if (here === "conversation") section = "tools";
    else if (here === "guides") section = /^\/(wizard|contract|presentations)/.test(path) ? "tools" : /^\/guides/.test(path) ? "guides" : "";
    else if (/^\/start/.test(path)) section = "start";
    else if (/^\/talks/.test(path)) section = "talks";
    else if (/^\/about-dale/.test(path)) section = "about";
    document.querySelectorAll(".csg-nav [data-s]").forEach(function (a) {
      if (a.getAttribute("data-s") !== section) return;
      if (a.tagName === "DETAILS") a.classList.add("csg-here"); else a.setAttribute("aria-current", "page");
    });
  }
  function close(except) {
    document.querySelectorAll(".csg-nav details[open]").forEach(function (d) { if (d !== except) d.open = false; });
  }
  document.addEventListener("click", function (e) { close(e.target.closest(".csg-nav details")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(null); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
