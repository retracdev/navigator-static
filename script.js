// Render Lucide icons (<i data-lucide="...">)
if (window.lucide) lucide.createIcons();

// "Coming soon" popup
(function () {
  function close(dialog) {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return dialog.close();
    dialog.classList.add("is-closing");
    dialog.addEventListener("animationend", function done(e) {
      if (e.target !== dialog) return;
      dialog.removeEventListener("animationend", done);
      dialog.classList.remove("is-closing");
      dialog.close();
    });
  }

  document.querySelectorAll("[data-open-dialog]").forEach(function (btn) {
    var dialog = document.getElementById(btn.getAttribute("data-open-dialog"));
    if (!dialog || !dialog.showModal) return;
    btn.addEventListener("click", function () { dialog.showModal(); });

    // Close buttons, clicking the dark backdrop, and Escape all animate out
    dialog.querySelectorAll("[data-close-dialog]").forEach(function (b) {
      b.addEventListener("click", function () { close(dialog); });
    });
    dialog.addEventListener("click", function (e) {
      if (e.target !== dialog) return;
      var r = dialog.getBoundingClientRect();
      var outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (outside) close(dialog);
    });
    dialog.addEventListener("cancel", function (e) { e.preventDefault(); close(dialog); });
  });
})();

// Fade sections/cards in as they scroll into view
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("js");

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(function (el) { io.observe(el); });
})();
